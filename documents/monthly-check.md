# Monthly scholarship check

A Claude scheduled task runs at about 9 AM New York time on the 6th of each
month. It rechecks every program, looks for up to five new ones, and opens a
pull request if anything changed.

- Review: check the source links, then merge or close the pull request.
- After merging: run git pull on your computer.
- No pull request: open the task's run to see why.
- View, pause or delete: https://claude.ai/code/routines
