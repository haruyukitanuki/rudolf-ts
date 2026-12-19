# `@tanuden/rudolf`

TypeScript types and runtime helpers for the **Rudolf (Railway Unified Display Object Link Format)** wire schema.

## Install

```bash
npm install @tanuden/rudolf
```

## Usage

```ts
import { emptyOutputDataFrame, emptyPhysics, SignalPhase, SideOpened } from "@tanuden/rudolf";

const frame = emptyOutputDataFrame();
const physics = emptyPhysics();
physics.speed = 78.4;
frame.physics = physics;

if (frame.signals.list[0]?.phase === SignalPhase.R) {
  // stop signal
}

if (frame.doors.perCar[0]?.sideOpened === SideOpened.Right) {
  // right doors open on car 1
}
```

**Prescribed commands are plain discriminated objects. `CommandKind` lists the nine closed command kinds, and the capability helpers build the `input.command.*` / `input.button.*` keys:**

```ts
import type { InputCommand } from "@tanuden/rudolf";
import {
  CommandKind,
  EB,
  SCHEMA_VERSION,
  commandCapabilityKey,
  emptySimulatorProfile,
} from "@tanuden/rudolf";

const profile = emptySimulatorProfile();
const input: InputCommand = {
  schemaVersion: SCHEMA_VERSION,
  kind: "InputCommand",
  scenarioId: "51a35aec-d930-455f-a8fa-58f686f87254",
  sentAt: new Date().toISOString(),
  sequenceNumber: 1,
  command: { kind: CommandKind.SetNotch, value: EB },
};

if (profile.capabilities[commandCapabilityKey(input.command.kind)] === true) {
  // send input
}
```

**Capability flags and vocabulary overrides live on `SimulatorProfile`:**

```ts
import { emptySimulatorProfile } from "@tanuden/rudolf";

const profile = emptySimulatorProfile();
profile.capabilities["physics.gradient"] = true;

if (profile.capabilities["physics.gradient"] === true) {
  // gradient is available
}

const doorCloseLamp = profile.vocabularies.lamps?.doorClose; // 0
console.log(doorCloseLamp);
```

**Read nullable frame data with explicit checks:**

```ts
import { emptyOutputDataFrame } from "@tanuden/rudolf";

const frame = emptyOutputDataFrame();

const nextStation =
  frame.stations.nextIndex !== null
    ? (frame.stations.list[frame.stations.nextIndex] ?? null)
    : null;
const nextSpeedLimit = frame.speedLimits.next?.[0] ?? null;

if (nextStation) {
  console.log(nextStation.name, nextStation.arrival);
}

if (nextSpeedLimit) {
  console.log(nextSpeedLimit.limit, nextSpeedLimit.distance);
}
```

This package exports TypeScript types plus runtime enums, constants, factories, and helpers. No runtime validation, no transport, no logic. It is environment-neutral (works in both browser and Node.js).

## Specification

See [Rudolf spec](https://github.com/haruyukitanuki/Rudolf/blob/main/docs/rudolf-spec.md) for the full wire format.

## Open Source @ Tanuden

Rudolf is Open Source Software (OSS), licensed under Apache 2.0. You may freely distribute, use and modify code provided to you in repository in accordance with it.

A copy of the license can be found at the root of the repository [here](./LICENSE).

## Support

[Tanuden Discord Server](https://go.tanu.ch/tanuden-discord) | [Twitter](https://go.tanu.ch/twitter) | [YouTube](https://go.tanu.ch/tanutube)

**Tanukigawa Railway | Copyright (c) 2026 Haruyuki Tanukiji.**
