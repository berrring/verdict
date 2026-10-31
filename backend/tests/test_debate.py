import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.debate import PRESETS, run_debate


class DebateEngineTests(unittest.TestCase):
    def test_dev_cli_scores_higher_than_vr_social(self) -> None:
        cli = run_debate(PRESETS[2]["text"])
        vr = run_debate(PRESETS[3]["text"])
        self.assertGreater(cli.score, vr.score)
        self.assertEqual(len(cli.rounds), 6)
        self.assertEqual(len(cli.experiments), 4)

    def test_empty_idea_raises(self) -> None:
        with self.assertRaises(ValueError):
            run_debate("   ")


if __name__ == "__main__":
    unittest.main()
