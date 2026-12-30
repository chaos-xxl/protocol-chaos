# From one Event to an island

**[OpenWorld has moved](https://github.com/chaos-xxl/openworld)** · [Explore eight worlds](https://chaos-xxl.github.io/openworld/?world=diver&lang=en#people) · [中文](openworld-guide.zh-CN.md) · [Protocol Chaos](../README.md)

<a name="eight-people-eight-worlds"></a>
<a name="how-openworld-turns-memories-into-3d-scenes"></a>
<a name="how-it-works"></a>
<a name="underneath-protocol-chaos-keeps-the-matters"></a>
<a name="on-top-openworld-draws-them"></a>

## What crosses the boundary

In the [rescheduling example](../examples/reschedule.mjs), a plan changes from Saturday to Sunday. The fictional family wants only the latest plan and the camera on the island. The example emits a local label, the chosen title, a camera and an approved caption. The repository ID, user statements and revision history stay out of the file.

~~~json
{"notes":[{"id":"photo-1","title":"给爸妈拍一张海边合影","item":"camera","caption":"周日去海边，带上爸爸的老相机。"}]}
~~~

<a name="run-it"></a>
<a name="the-eight-worlds-on-your-computer"></a>

## Try it without a personal repository

From a Protocol Chaos checkout on macOS or Linux with Node.js 20+, run these commands. The first installs the protocol dependencies. The last fetches the separately published renderer. The temporary directory is new on each run.

~~~sh
npm ci --ignore-scripts
out=$(mktemp -d)
node examples/reschedule.mjs --openworld > "$out/photo.json"
npx protocol-chaos-fangcun@0.8.0 --input "$out/photo.json" --private --captions --out "$out/photo.html"
~~~

Open `photo.private.html` from the printed path. The camera’s caption says to go on Sunday and bring Dad’s old camera. `photo.html` holds the scenery. Real private pages and `.local.json` files contain unencrypted text. Check the scenery for identifiable details too.

For your own records, choose the fields explicitly and keep the text on your device. The [OpenWorld Skill](https://github.com/chaos-xxl/openworld/blob/main/integrations/skills/openworld/SKILL.md) also describes how to prepare a read-only snapshot. [Data and permissions](protocol-guide.md#your-data).

<a name="build-it-with-us"></a>

## Earlier links

[Scene guide and development](https://github.com/chaos-xxl/openworld/blob/main/docs/openworld-guide.md) · [Former source tree](https://github.com/chaos-xxl/protocol-chaos/tree/9ba7500e44ecec4ac452e24b7eb4096ec088b556/fangcun) · [Original guide](https://github.com/chaos-xxl/protocol-chaos/blob/9ba7500e44ecec4ac452e24b7eb4096ec088b556/docs/openworld-guide.md) · [Old CLI](../fangcun/README.md)
