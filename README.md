# Bill Desk

A small demo of one site's agent asking another site's agent for help.

Three made-up builders want paying. Bill Desk cannot check sums. Its agent reads the
bill and asks the agent of [Does It Add Up](https://github.com/pejuponraj-prog/does-it-add-up),
a separate site, to check it. Both sites are by Ponraj Asirwadam Paulraj.

Ask "Can I pay bill WX-02?". Two digits are swapped in one volume of concrete, so the
builder asks for £20,378.32 and is owed £19,444.66.

## The linked site

- The partner is `https://pejuponraj-prog.github.io/does-it-add-up/does_it_add_up`.
- Both sites are on one host, pejuponraj-prog.github.io, and the runtime asks nothing
  before a call on the same host. A copy on another host shows a card with the start of
  the question first, and sends nothing if you say no.
- The question holds the bill's number and lines. The assistant is told to leave the
  builder's name out.
- The partner's agents run in your browser, on your AI provider and key. They get only
  the two checks that Does It Add Up shares with every site.
- **Check the sums** needs no key. It imports one file from the partner.

Nothing is paid here, and no bill is sent to a server of ours.

## Run it

You need Node.js 22 or newer and git.

    sh build.sh
    npx http-server -p 8080

Open http://127.0.0.1:8080. Tests: `node --test "tests/*.test.mjs"`.

Apache License 2.0. The runtime is Apache License 2.0, by Cognizant.
