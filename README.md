# Git Rescue Lab

[![A browser demo comparing git reset --mixed and --soft. Both move HEAD back, but only --soft leaves app.js staged.](docs/undo.gif)](https://deepakdevlabs18.github.io/git-rescue-lab/)

**Committed too soon? Try three ways to undo it without touching your own files.** Git Rescue Lab helps developers learning Git see what each command does to their commits, staged changes, working files and stash.

**[Play now](https://deepakdevlabs18.github.io/git-rescue-lab/)** · [Try the hardest mission](https://deepakdevlabs18.github.io/git-rescue-lab/#transfer) · [Good first issues](https://github.com/DeepakDevLabs18/git-rescue-lab/labels/good%20first%20issue)

## 30-second quick start

Open the [Undo mission](https://deepakdevlabs18.github.io/git-rescue-lab/#undo). Pick `--mixed` and look at **Unstaged**. Then pick `--soft` and look at **Staged**. Each attempt starts from the same snapshot.

Prefer a local copy? With Git and Python 3 installed, run these commands and visit [localhost:8000](http://127.0.0.1:8000/).

```sh
git clone https://github.com/DeepakDevLabs18/git-rescue-lab.git
cd git-rescue-lab
python -m http.server 8000 --bind 127.0.0.1
```

You can also open `index.html` directly. The browser uses predefined outcomes and has no shell access. A separate test suite checks all **18 choices** against real Git in temporary repositories.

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

[Contribution guide](CONTRIBUTING.md) · [MIT license](LICENSE)
