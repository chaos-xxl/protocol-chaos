# How OpenWorld turns memories into 3D scenes

[Back to OpenWorld](../README.md)

## Eight people, eight worlds

[Explore the worlds of eight fictional islanders](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=en#people). Pick a portrait, then click a marked object to see the records behind it.

OpenWorld groups related records and builds a landscape from the content and size of each group. The table compares three of the [eight sample datasets](../fangcun/user/examples/README.md) with the terrain, buildings and objects they produced. Click a picture to explore the scene.

<table>
<tr>
<td width="40%" valign="top"><a href="https://chaos-xxl.github.io/protocol-chaos/worlds/newmom.html?world=newmom&amp;lang=en&amp;from=people"><img src="media/worlds/newmom.jpg" width="100%" alt="A family house with a yard. Its front is cut open, showing six rooms."></a></td>
<td valign="top">

**A family house.** A product designer with a nine-month-old daughter.

- **Her daughter, 79 matters.** The largest makes this a family house with a yard, its front cut open like a doll's house, with one room for each part of that matter. The crib is in the nursery, the tall cabinets and curtains from the renovation are in the living room, the stroller waits on the path and the toys lie on a blanket.
- **Her job, 14.** Two buildings at the side, for its two largest parts.
- **Recovering from the birth, 7.** A running loop in the yard.
- **Landmarks come from matters too.** The giant panda is a family trip planned for the week her daughter turns one, and the tower stands in the park across from the flat they are moving into.

</td>
</tr>
<tr>
<td width="40%" valign="top"><a href="https://chaos-xxl.github.io/protocol-chaos/worlds/cafe.html?world=cafe&amp;lang=en&amp;from=people"><img src="media/worlds/cafe.jpg" width="100%" alt="A harbour town: three buildings along a stone quay, and the sea in front with a temple on a rock."></a></td>
<td valign="top">

**A harbour town.** He runs a café, roasts his own beans and surfs before opening.

- **The café, 57 matters.** A harbour town: three buildings along the quay, one for each of the café's three largest parts, with floors by the number of matters in each. The part with the espresso machine sets tables and parasols out on the promenade.
- **Surfing, 16.** The sea takes the front third, cut open to show what is under the water, with palms and a surfboard on the sand.
- **Home, 29.** He lives above the café with his partner and a ginger cat: a cut-away cottage on the slope.
- **Landmarks.** The temple on the rock is a sunset he plans to see in Bali during a surf camp. The TV tower behind is Shanghai, where he is looking at spaces for a second café.

</td>
</tr>
<tr>
<td width="40%" valign="top"><a href="https://chaos-xxl.github.io/protocol-chaos/worlds/skier.html?world=skier&amp;lang=en&amp;from=people"><img src="media/worlds/skier.jpg" width="100%" alt="A snowy mountain with pine forest, a chairlift and a lake at its foot."></a></td>
<td valign="top">

**A snowy mountain.** A software engineer who spends every winter weekend teaching snowboarding.

- **Snowboarding, 50 matters.** A snowy mountain 11 metres high, with two runs through the pines and a chairlift whose chairs move. Snow falls over the whole mountain, because one of these matters is about skiing.
- **Home, 27.** A cut-away log cabin at the foot, with the tall cabinets and curtains of the flat he is renovating for his parents.
- **Work, 18.** Two office buildings at the foot of the mountain, for its two largest parts.
- **Landmarks.** The ski jump is the one his seasonal flat looks out on, and the cathedral stands two streets from his parents' home.

</td>
</tr>
</table>

<p align="center"><img src="media/turn-family-house.jpg" width="100%" alt="The family house seen from the front, the right, the back and the left."></p>

<p align="center"><sub>The family house from the front, the right, the back and the left. On the <a href="https://chaos-xxl.github.io/protocol-chaos/?world=newmom&amp;lang=en">live page</a>, drag to turn a world and switch on its sound.</sub></p>

## How it works

~~~mermaid
flowchart LR
  you(["You"]) -->|talk| agents["Your AI assistants<br/>Claude Code · Codex<br/>Hermes · Kiro · …"]
  agents <-->|"read and record<br/>over MCP"| repo[("Your repository<br/>matters · your words<br/>every change")]
  repo -->|"read-only<br/>snapshot"| world["OpenWorld<br/>one offline page"]
~~~

### Underneath: Protocol Chaos keeps the matters

People tell their assistants about trips, renovations, a new job, a child, a training plan. Each sounds like a one-off, and most belong to something larger. Protocol Chaos keeps them as **matters** (Events, in the specification) in one repository the user holds, where every connected assistant can read them, add to them and connect them.

- **A matter** has a title and a state, where it stands now, and its goal, constraints and plan in plain language. It can belong to larger matters, and it can refer to the people, places and things involved.
- **Your words are kept as you said them.** An assistant marks what it infers, with the basis, and your corrections win.
- **Every change is a revision** naming the assistant that made it and the words it rests on. Assistants write under their own names, never as you, and the server never reorganises matters on its own.
- **Answer first, record after.** An assistant answers you, then records what changed. An organizer folds the recorded words into the matters later, so the next conversation, in the same assistant or another, starts from where things stand.
- **The repository is yours.** It is a file on your computer, or on your own server when several computers share it. Protocol Chaos runs no service of its own.

Any MCP client can take part. The [specification](../PROTOCOL.md) defines the records and operations, and the [conformance tests](../conformance/README.md) check any server against it.

This is part of the designer's repository, the one the family house grew from. Each number counts a matter together with all its parts.

~~~text
79  Her daughter, born in March 2026
16  ├── Renovating a flat across from the park, moving in summer 2027
 9  ├── Feeding: breast milk, frozen milk and first solids
 8  ├── Family money: mortgage, rent and the renovation
 7  ├── Living with her mother-in-law, who came to help
 6  ├── Sleep: night waking and sleep training
 6  ├── Eczema since she was two months old
    └── …
14  Product designer, back at work after maternity leave
 7  Postpartum recovery
~~~

### On top: OpenWorld draws them

By default, OpenWorld reads a snapshot with each matter's id, title, state and parents.

1. **Count.** A top-level matter counts itself and all its parts. Cancelled ones are left out, and top-level matters about the same kind of place are counted together.
2. **Judge.** Your own assistant reads the titles and decides which kind of place each top-level matter belongs to, and which objects a matter involves: a crib, a surfboard, a chairlift, a landmark. It writes this down in a file next to the snapshot. OpenWorld itself calls no model.
3. **Build.** The largest matter picks the landform, and the next two change a part of it. Sizes follow the counts: a building for each part, with floors by its number of matters; a cut-away room for each part; the height of the mountain; the width of a field. Landmarks are small programs your assistant writes, which OpenWorld checks before drawing them ([ITEMS.md](../fangcun/user/ITEMS.md)).
4. **Pack.** JavaScript builds the geometry and surface patterns, and three.js r187 draws the scene. The scenery page opens offline and contains no matter titles.

The same data always grows the same world. [Choose how to read your stories](../fangcun/user/README.md#在本机看物件和事情的联系). A private copy opens with the titles already in place. You can also keep the text separate and select it each time. Keep both `*.private.html` and `*.local.json` on your device. They contain unencrypted text.

| When the largest matter is about | The place is |
|---|---|
| Work, a shop, a studio | A hill town, or a harbour town when one of the next two is the sea |
| The sea: diving, surfing, islands | An island |
| Skiing, climbing, travel | A snowy mountain |
| A garden or fields | A terraced farm |
| Home, with a child or a dog | A family house with a yard |
| Home, with neither | A flat in an old block in the city |
| Running and other sport | A lake with a running track |
| A forest: hiking, camping | A forest valley |

The full rules, including what the other two matters become in each place, are in [COMPOSE.md](../fangcun/user/COMPOSE.md), in Chinese for now.

## Run it

### The eight worlds, on your computer

No accounts and no API keys. Requires Node.js 20 or later.

~~~sh
git clone https://github.com/chaos-xxl/protocol-chaos
cd protocol-chaos
npm install --prefix fangcun/viewer
node fangcun/user/serve.mjs
~~~

With the local server running, open `http://127.0.0.1:5176/b/?world=diver&style=paper&lang=en`. Click a marked object to see its records. Switch between Ink and Clay to compare the same view. Local sample records are in Chinese. The [online demo](https://chaos-xxl.github.io/protocol-chaos/worlds/diver.html?world=diver&lang=en) has English captions.

Drag to turn a world, double-click to return to the front, or choose Hide UI to hide the dots and captions. [More examples and controls](../fangcun/README.md#run-it).

## Build it with us

**Where help is wanted most**

| Area | What would help |
|---|---|
| **Terrain and water** | More natural hills, slopes, creeks and waterfalls; the cut-away sea |
| **Light, materials and style** | Softer light on clay and steadier ink lines as the camera moves |
| **Motion** | Wind, water, birds and the camera, as fixed loops that never show progress |
| **Props** | Sixty-odd procedural buildings, trees, furniture and landmarks; more of them, and finer |
| **Phones and interaction** | Smoother zooming, easier selection of small objects and a photo mode |

**How to start.** Run the eight worlds, pick one and look at it from four sides (`?world=cafe&az=0`, `90`, `180`, `270`). Whatever bothers you most is a good place to begin, or take one of the [mobile tests](https://github.com/chaos-xxl/protocol-chaos/issues/6). The code is plain JavaScript, with three.js as its only runtime library: one file per landform in [fangcun/user/core/land/](../fangcun/user/core/land/) (the hill town is in [core/place/](../fangcun/user/core/place/)), the props in [library.js](../fangcun/user/core/library.js), and the renderer, motion and sound in [fangcun/user/b/](../fangcun/user/b/). Before a pull request, look at the eight people from four directions, check that the motion stays at 60 frames, and use fictional data only.

**The protocol welcomes help too.** Cases from real use where it falls short, implementations in other languages (the conformance suite tells you when yours is right), setup for more assistants (each one is an object in [server/install.mjs](../server/install.mjs)), and real-session checks of an assistant you use.

**Where to talk.** [Discussions](https://github.com/chaos-xxl/protocol-chaos/discussions) for questions and ideas, [issues](https://github.com/chaos-xxl/protocol-chaos/issues) for bugs and proposals, and a private report for security problems, as [SECURITY.md](../SECURITY.md) describes. [CONTRIBUTING.md](../CONTRIBUTING.md) explains how changes are decided.
