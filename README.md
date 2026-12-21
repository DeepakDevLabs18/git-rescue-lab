# Git Rescue Lab

**Would you run `git reset --soft`, `--mixed`, or `--hard` if you wanted to undo a commit and keep its changes staged?**

[Play the six missions](https://deepakdevlabs18.github.io/git-rescue-lab/) · [Jump to the final challenge](https://deepakdevlabs18.github.io/git-rescue-lab/#transfer) · [Report an issue](https://github.com/DeepakDevLabs18/git-rescue-lab/issues/new)

Pick a command and watch the commit history, staging area, working tree and stash change. Try the other choices to see exactly where the results diverge. Each choice starts from the original snapshot.

**No installation. No real repository access.** The browser uses predefined outcomes. A separate test suite checks them against real Git in temporary repositories.

## Challenge a teammate

Send someone a mission link and compare your predictions before clicking. No account or score sharing required.

| Mission | Can you do it? |
| --- | --- |
| [01 · Undo](https://deepakdevlabs18.github.io/git-rescue-lab/#undo) | Take back a local commit without losing the staged patch |
| [02 · Unstage](https://deepakdevlabs18.github.io/git-rescue-lab/#unstage) | Keep an edit out of the next commit |
| [03 · Shared](https://deepakdevlabs18.github.io/git-rescue-lab/#shared) | Reverse a bad change on shared main |
| [04 · Pause](https://deepakdevlabs18.github.io/git-rescue-lab/#pause) | Set work aside for an urgent review |
| [05 · Recover](https://deepakdevlabs18.github.io/git-rescue-lab/#recover) | Restore a stash and keep a backup |
| [06 · Transfer](https://deepakdevlabs18.github.io/git-rescue-lab/#transfer) | Bring across one fix without the prototype |

## Run locally

Download [index.html](https://github.com/DeepakDevLabs18/git-rescue-lab/raw/refs/heads/main/index.html) and open it in a browser. Progress lasts until reload. The copy button shares a public link to the selected challenge.

## Check the simulation

With modern Git and Node.js 20 or later installed, run `node test.mjs` in the project directory. It builds a disposable repository per option, runs that command and checks history, staged and unstaged paths, and stash count. No npm install.

The examples use tracked files, cleanly applicable patches and simplified commit labels. Remotes, merge conflicts, reflog entries and untracked files are outside the simulation. Some choices deliberately discard work. Check your own repository carefully before using a command elsewhere.

## Contribute

Have a Git mistake worth practicing? [Suggest a mission](https://github.com/DeepakDevLabs18/git-rescue-lab/issues/new) with a starting state, three plausible commands and the exact result you want. Use invented examples and keep private code out of issues.

Star the project if you want to find it again before your next Git rescue.
