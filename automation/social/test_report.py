import runpy
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

api = runpy.run_path(str(Path(__file__).with_name("report.py")))


class SocialTests(unittest.TestCase):
    def test_slow_counter(self):
        def read(url):
            page = int(url.split("page=")[1])
            return {"posts": [{"_id":"a"},{"_id":"b"}] if page == 1 else [],
                    "pagination":{"page":page,"pages":1,"total":1}}
        with patch.dict(api["pages"].__globals__, get=read):
            self.assertEqual(len(api["pages"]("posts?status=scheduled")), 2)

    def test_incomplete(self):
        def read(url):
            return {"posts": [], "pagination":{"page":1,"pages":1,"total":1}}
        with patch.dict(api["pages"].__globals__, get=read):
            with self.assertRaises(ValueError):
                api["pages"]("posts?order=desc")

    def test_pending_channels(self):
        post = {"status":"scheduled", "scheduledFor":"2026-12-26T23:30:00Z", "content":"test",
                "platforms":[{"accountId":{"_id":acc},"platform":net,"status":"pending"}
                             for net,acc in api["ACCOUNTS"].items()]}
        with patch.dict(api["queue"].__globals__, pages=lambda url:[post]):
            self.assertEqual(api["queue"]()[date(2026,12,27)],
                             [("tiktok","scheduled","test"),("youtube","scheduled","test")])

    def test_other_accounts(self):
        self.assertFalse(api["own"]({"accountId":"other","platform":"tiktok"}))


if __name__ == "__main__":
    unittest.main()
