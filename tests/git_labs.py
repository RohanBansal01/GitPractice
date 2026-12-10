"""Isolated Git behavior tests; never operate on the learner's repository."""
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

class GitLabs(unittest.TestCase):
    def setUp(self):
        """Create a disposable repository and baseline commit for each independent test."""
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.repo = self.root / "repo"
        self.repo.mkdir()
        self.env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
        self.env.update(GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=str(self.root / "empty-config"), GIT_TERMINAL_PROMPT="0", GIT_EDITOR="true", LC_ALL="C", LANG="C")
        self.git("init", "-b", "main")
        self.git("config", "user.name", "Practice")
        self.git("config", "user.email", "practice@example.invalid")
        self.git("config", "core.autocrlf", "false")
        self.git("config", "commit.gpgsign", "false")
        self.commit("base")

    def git(self, *args, code=0):
        p = subprocess.run(["git", *args], cwd=self.repo, env=self.env, capture_output=True, text=True, timeout=60)
        self.assertEqual(p.returncode, code, (args, p.stdout, p.stderr))
        return p.stdout.rstrip("\r\n")

    def write(self, value, name="example.txt"):
        (self.repo / name).write_bytes((value + "\n").encode())

    def commit(self, value):
        self.write(value)
        self.git("add", "example.txt")
        self.git("commit", "-m", value)
        return self.git("rev-parse", "HEAD")

    def test_reset_restore(self):
        base = self.git("rev-parse", "HEAD")
        self.commit("second")
        self.git("reset", "--soft", base)
        self.assertEqual(self.git("status", "--porcelain"), "M  example.txt")
        self.git("restore", "--staged", "example.txt")
        self.assertEqual(self.git("status", "--porcelain"), " M example.txt")
        self.git("restore", "example.txt")
        self.assertEqual(self.git("status", "--porcelain"), "")

    def test_revert(self):
        base = self.git("rev-parse", "HEAD")
        second = self.commit("second")
        self.git("revert", "--no-edit", second)
        self.assertEqual(self.git("diff", base, "HEAD"), "")
        self.assertEqual(self.git("rev-parse", "HEAD^"), second)

    def test_cherry_pick(self):
        self.git("switch", "-c", "feature")
        self.write("fix", "fix.txt")
        self.git("add", "fix.txt")
        self.git("commit", "-m", "fix")
        fix = self.git("rev-parse", "HEAD")
        self.git("switch", "main")
        self.commit("main change")
        self.git("cherry-pick", fix)
        self.assertNotEqual(self.git("rev-parse", "HEAD"), fix)
        self.assertEqual((self.repo / "fix.txt").read_bytes(), b"fix\n")

    def test_conflict_abort(self):
        self.git("switch", "-c", "feature")
        self.commit("feature")
        self.git("switch", "main")
        tip = self.commit("main")
        self.git("merge", "feature", code=1)
        self.assertEqual(len(self.git("ls-files", "-u").splitlines()), 3)
        self.git("merge", "--abort")
        self.assertEqual(self.git("rev-parse", "HEAD"), tip)
        self.assertEqual(self.git("status", "--porcelain"), "")

    def test_rerere(self):
        self.git("config", "rerere.enabled", "true")
        self.git("config", "rerere.autoupdate", "false")
        self.git("switch", "-c", "feature")
        self.commit("feature")
        self.git("switch", "main")
        self.commit("main")
        self.git("merge", "feature", code=1)
        self.write("resolved")
        self.git("rerere")
        self.git("merge", "--abort")
        self.git("merge", "feature", code=1)
        self.assertEqual((self.repo / "example.txt").read_bytes(), b"resolved\n")
        self.git("add", "example.txt")
        self.git("commit", "-m", "resolved merge")

    def test_bisect(self):
        good = self.git("rev-parse", "HEAD")
        self.commit("still good")
        bad = self.commit("bug")
        tip = self.commit("still broken")
        self.git("bisect", "start", tip, good)
        # Stop when the bad boundary's parent is a classified good commit.
        # Do not depend on version-specific human-readable output.
        for _ in range(5):
            boundary = self.git("rev-parse", "refs/bisect/bad")
            parent = self.git("rev-parse", boundary + "^")
            # for-each-ref matches whole path components, so enumerate
            # the namespace and filter by the actual ref name instead.
            good_refs = [
                line.split()[0]
                for line in self.git("for-each-ref", "--format=%(objectname) %(refname)", "refs/bisect").splitlines()
                if line.split()[1].startswith("refs/bisect/good-")
            ]
            if parent in good_refs:
                self.assertEqual(boundary, bad)
                break
            value = (self.repo / "example.txt").read_text().strip()
            self.git("bisect", "bad" if value in ("bug", "still broken") else "good")
        else:
            self.fail("bisect boundaries did not converge")
        self.git("bisect", "reset")
        self.assertEqual(self.git("rev-parse", "HEAD"), tip)

    def test_tags(self):
        self.git("tag", "light")
        self.git("tag", "-a", "annotated", "-m", "release")
        self.assertEqual(self.git("cat-file", "-t", "light"), "commit")
        self.assertEqual(self.git("cat-file", "-t", "annotated"), "tag")

    def test_stash(self):
        self.write("edit")
        self.git("stash", "push", "-m", "practice")
        self.assertEqual(self.git("status", "--porcelain"), "")
        self.git("stash", "apply")
        self.assertEqual((self.repo / "example.txt").read_bytes(), b"edit\n")
        self.assertNotEqual(self.git("stash", "list"), "")

    def test_fast_forward(self):
        self.git("switch", "-c", "feature")
        tip = self.commit("feature")
        self.git("switch", "main")
        self.git("merge", "--ff-only", "feature")
        self.assertEqual(self.git("rev-parse", "HEAD"), tip)

    def test_reflog_recovery(self):
        base = self.git("rev-parse", "HEAD")
        tip = self.commit("recoverable")
        self.git("reset", "--hard", base)
        self.assertEqual(self.git("rev-parse", "HEAD@{1}"), tip)
        self.git("branch", "recovered", tip)
        self.assertEqual(self.git("rev-parse", "recovered"), tip)

    def test_ignore(self):
        self.write("*.tmp", ".gitignore")
        self.write("temporary", "sample.tmp")
        self.assertEqual(self.git("check-ignore", "sample.tmp"), "sample.tmp")

    def test_clean_dry_run(self):
        self.write("temporary", "sample.tmp")
        self.assertIn("sample.tmp", self.git("clean", "-nd"))
        self.assertTrue((self.repo / "sample.tmp").exists())

    def test_detached_head(self):
        tip = self.git("rev-parse", "HEAD")
        self.git("switch", "--detach", tip)
        self.git("symbolic-ref", "-q", "HEAD", code=1)
        self.git("switch", "-c", "recovered")
        self.assertEqual(self.git("rev-parse", "HEAD"), tip)

if __name__ == "__main__":
    unittest.main(verbosity=2)
