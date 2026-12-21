# Contributing to Git Rescue Lab

Want a small first task? [Browse good first issues](https://github.com/DeepakDevLabs18/git-rescue-lab/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22). Comment with your plan so other contributors can see what is in progress.

## Try a change

Fork this repository on GitHub. Replace YOUR-USERNAME with your GitHub handle.

```sh
git clone https://github.com/YOUR-USERNAME/git-rescue-lab.git
cd git-rescue-lab
git switch -c improve-mission
```

Open `index.html` directly in a browser. Keep it usable offline without dependencies. Try the affected mission from a fresh page, choose a wrong answer, reset, then solve it. Check narrow screens and keyboard navigation for UI changes.

## Verify the behavior

Run `node test.mjs` with Node.js 20+ and modern Git. The test executes commands from the mission data in disposable repositories. Review changes to commands and test code before running a contributor's branch. Never test destructive commands in your working project.

- For a new mission, describe the initial commits, file state and goal. Give three commands and explain the outcome of each.
- Update the mission data and navigation in `index.html`. Check the mission count, completion message and direct links.
- Reproduce each command in the test fixture and check history, staging, working files and stash entries. Add assertions for file contents when they matter.

## Open a pull request

Push your branch to your fork and open a pull request against `main`. Explain what a learner can now do, how you tested it and any remaining limitations. For visual changes, include a screenshot if possible.

For bugs, include a mission link, reproduction steps, browser and expected versus actual behavior. Use invented data. Keep private code and credentials out of reports.
