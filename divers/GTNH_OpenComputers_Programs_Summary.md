---
layout: page
title: /divers/GTNH:OC
---

# OpenComputers programs for GregTech: New Horizons (GTNH)

**Research date:** 31 December 2026  
**Scope:** Publicly discoverable OpenComputers (OC) projects, Lua scripts, and supporting tools relevant to GTNH. This is a practical catalogue, not an exhaustive inventory of every private server script, forum post, or unindexed paste.

## At a glance

| Area | Project | Main purpose | Maturity / notes |
|---|---|---|---|
| AE2 / factory dashboard | [GTNH Craft Monitor](https://github.com/Maselkov/gtnh-craft-monitor) | Browser dashboard for AE2 crafting, stock, recipes, and power telemetry; can submit/cancel crafts | Broad feature set; external server and OC adapters required |
| AE2 / remote control | [RemoteOC-GTNH-AE2](https://github.com/z5882852/RemoteOC-GTNH-AE2) | Remote AE2 inventory, fluid, CPU and craft-order interface | Explicit 2.9.0-beta-3 branch; external host required |
| Power display | [GTNH-PowerDisplay](https://github.com/DylanTaylor1/GTNH-PowerDisplay) | Live LSC charge and power-flow HUD on AR Glasses | Display/monitoring, not generator dispatch |
| Reactor control | [GTNH Vacuum Reactor Controller](https://github.com/Sopel97/gtnh_vacuum_reactor) | Maintain and operate several IC2 Vacuum Reactors | Powerful, but reactor layout and fail-safe details matter |
| Space Elevator | [MEDINA / GTNH-Miner](https://github.com/DanHulton/GTNH-Miner/tree/main/space-miner) | Monitor stock and automatically dispatch Space Elevator Mining Modules | Detailed v1.5 documentation; multi-node telemetry setup |
| Dissolution Tank | [GTNH Wiki — Dissolution Tank Automation](https://gtnh.huijiwiki.com/wiki/%E6%BA%B6%E8%A7%A3%E7%BD%90%E8%87%AA%E5%8A%A8%E5%8C%96) | Exact-ratio fluid loading using multiple input hatches or an OC microcontroller script | Wiki guide for 2.9.0; notes differences from 2.9.3 |
| Water production | [GTNH-OC-Water-Line-Control](https://github.com/Navatusein/GTNH-OC-Water-Line-Control) | Automate a multi-tier distilled-water production line | GTNH 2.9+ version marked beta in repository |
| Thaumcraft | [GTNH-OC-Infusion-Control](https://github.com/Navatusein/GTNH-OC-Infusion-Control) | Stage ingredients/aspects and run Runic Matrix recipes | 2.9+ update marked beta in repository |
| Late-game recipes | [GTNH-OC-God-Forge-Control](https://github.com/Navatusein/GTNH-OC-God-Forge-Control) | Automate Heliofusion Exoticizer production | 2.9+ update marked beta in repository |
| Late-game recipes | [GTNH-OC-Black-Hole-Control](https://github.com/Navatusein/GTNH-OC-Black-Hole-Control) | Automate Pseudostable Black Hole Containment Field recipes | 2.9+ update marked beta in repository |
| Blood Magic | [GTNH-OC-Teleposer-Control](https://github.com/Navatusein/GTNH-OC-Teleposer-Control) | Automate moving the Teleposition Focus to a Teleposer | Narrow-purpose utility |
| AE2 stock | [GTNH-Stocking](https://github.com/DylanTaylor1/GTNH-Stocking) | Rebuild AE2 Level Maintainer settings from a persistent stock list | Small, focused script collection |
| Farming | [GTNH-Auto-Bees](https://github.com/v3rysp3d/GTNH-Auto-Bees) | Robot-managed Forestry bee breeding and stock management | Alpha; README says it has not yet been tested on a live GTNH server |
| Farming | [GTNH-CropAutomation](https://github.com/DylanTaylor1/GTNH-CropAutomation) | Robot-managed IC2 crop breeding, stat improvement, and duplication | Legacy crop integration; check compatibility with CropsNH |
| General utilities | [oc-gtnh](https://github.com/lucemans/oc-gtnh) | Network tools, machine dashboards, debugging, remote shell, games, and an AI agent | Broad toolkit; some features have significant security implications |
| Script archive | [shinyashen/gtnh-oc-scripts](https://github.com/shinyashen/gtnh-oc-scripts) | Collection of GTNH scripts for dragon, Blood Magic, nuclear, mining, and other automation | Personal archive / deployment snapshots, not one unified application |
| Developer support | [GTNH-OC-Lua-Documentation](https://github.com/Navatusein/GTNH-OC-Lua-Documentation) | Lua Language Server definitions and autocomplete for GTNH OC APIs | Helpful reference; verify generated documentation against in-game APIs |
| Configuration support | [GTNH-OC-Web-Configurator](https://github.com/Navatusein/GTNH-OC-Web-Configurator) | Generate Lua config files from web forms and YAML descriptors | Supporting tool, not a controller itself |

---

## 1. Monitoring, dashboards, and AE2 interfaces

### 1.1 GTNH Craft Monitor

Repository: [Maselkov/gtnh-craft-monitor](https://github.com/Maselkov/gtnh-craft-monitor)

A broad browser-based control and monitoring dashboard for a GTNH base. OpenComputers scripts collect information from AE2 and connected GregTech machines, then send it to a small Flask server.

**What it does**

- Displays AE2 crafting CPUs, active jobs, progress, ingredients, and craft trees. The craft tree helps identify which sub-step is blocking a larger request.
- Lets players pin important jobs and receive notifications.
- Tracks LSC and multiblock stored energy over time, including charge/discharge rates and estimated time until full or empty.
- Searches ME item, fluid, and essentia stock; historical stock charts help identify consumption and shortages.
- Provides a recipe browser and multiblock-kit views.
- Supports remote craft requests and cancellation, with a plan preview; also supports batch ordering and stock rules.
- Can check patterns after GTNH recipe updates and send Discord/webhook alerts.
- Includes user roles and an AI/MCP-oriented interface for querying or acting on the monitored base.

**Architecture / requirements**

The repository describes a Docker-hosted service, reachable from the Minecraft server, plus OC computers with Internet Cards and adapters connected to the ME controller and relevant machines. AE2 crafting-monitor components are also used. The repository notes that crafting from the web page requires GTNH 2.9 beta-2 or later.

**Why it is interesting:** This is the most extensive all-round dashboard in this catalogue. It combines production visibility, stock monitoring, crafting diagnostics, and remote craft control. Its energy charts are useful for observing a power network, but the README does not describe a general-purpose generator dispatch algorithm.

### 1.2 RemoteOC-GTNH-AE2

Repository: [z5882852/RemoteOC-GTNH-AE2](https://github.com/z5882852/RemoteOC-GTNH-AE2)

A remote AE2 dashboard and ordering system. It separates the OC-side client, web frontend, and public-facing host service.

**What it does**

- Shows ME items, fluids, crafting CPUs, and active jobs remotely.
- Accepts craft requests through a browser interface.
- Supports automation workflows and multiple OC clients.
- Has an optional LSC / wireless power monitor with charge and trend information.
- Uses a mobile-friendly web interface.

**Version notes:** The repository documents a `GTNH 2.9.0-beta-3` branch and names the relevant GTNH AE2 / OC component versions. It accounts for 2.9 changes to fluid storage and crafting, including ordering amounts in mB. It requires a reachable host service and Docker Compose deployment. The README also warns that OC memory requirements rise with ME network size.

**Difference from Craft Monitor:** RemoteOC is primarily a remote AE2 interface and order endpoint. Craft Monitor documents a broader set of diagnostic, history, recipe, kit, and machine-monitoring features.

### 1.3 GTNH-PowerDisplay

Repository: [DylanTaylor1/GTNH-PowerDisplay](https://github.com/DylanTaylor1/GTNH-PowerDisplay)

A live power HUD for OpenComputers AR Glasses.

**What it displays**

- Current LSC stored energy.
- Whether the LSC is charging or discharging, with a rate indicator.
- Maximum storage capacity.
- Optional wireless-network energy information.
- Maintenance/problem text such as a warning that a connected system has problems.

The HUD is configurable and runs until stopped by the player. The documented setup uses a computer, screen, adapters, AR Glasses, and an Internet Card for the installer; some configurations also use an MFU to reach the LSC.

**Important distinction:** This is a player-facing instrument panel. It reads and displays power information; it is not documented as a controller for starting or stopping arbitrary generators.

### 1.4 GTNH-Stocking

Repository: [DylanTaylor1/GTNH-Stocking](https://github.com/DylanTaylor1/GTNH-Stocking)

A small set of scripts that automatically configures available AE2 Level Maintainers from a persistent `stockList` file.

The core idea is to keep the desired stock targets outside the Level Maintainers themselves. If a Level Maintainer is broken or moved, its settings can be recreated from the external list instead of being lost. The repository includes scanning, setup, stock-list, and automatic stocking scripts.

**Use case:** Rebuilding or applying many Level Maintainer settings consistently. This is useful alongside stock-monitoring systems, but it does not itself solve production scheduling or decide which factories should run.

---

## 2. Power generation and reactor automation

### 2.1 GTNH Vacuum Reactor Controller

Repository: [Sopel97/gtnh_vacuum_reactor](https://github.com/Sopel97/gtnh_vacuum_reactor)

An OC script for controlling multiple IC2 Vacuum Reactors.

**What it does**

- Defines the reactor chamber using a two-dimensional pattern: `C` for coolant, `R` for fuel rods, and `U` for components the program must leave untouched.
- Refills and maintains the chamber automatically.
- Replaces depleted coolant and fuel rods through a Transposer / ME setup.
- Uses redstone I/O to control reactor operation.
- Uses LSC charge thresholds with hysteresis: the documented defaults start generation at 50% storage and stop at 95%.
- Includes thermal and coolant-related safeguards, including a thermal cut-out.

The script can manage several reactors, with additional component requirements for each one. The author recommends suitable computer hardware and warns against unsupported rod-and-coolant-only layouts.

**Safety note:** Reactor control is not a harmless convenience script. The README describes a timeout/failure mode that can leave redstone enabled and the reactor running. Read the full warnings, validate the chamber pattern, test the shutdown path, and provide independent protection before using it on a live base.

### 2.2 `nuclear-cooler` in shinyashen's script archive

Repository: [shinyashen/gtnh-oc-scripts](https://github.com/shinyashen/gtnh-oc-scripts)

This archive includes a separate IC2 nuclear-reactor controller called `nuclear-cooler`.

**What it does**

- Replaces fuel and coolant automatically.
- Monitors wear / depletion and reactor temperature.
- Provides overheat protection and redstone latching.
- Uses coroutine-style concurrency to manage multiple reactors.
- Has configurable reactor profiles and redstone controls.

The archive identifies `justStart.lua` as the main entry point. Its control logic is distinct from the Vacuum Reactor Controller above; do not assume their chamber layouts, item handling, or safety behavior are interchangeable.

### 2.3 `GTNH-ICReactorWithOC`

Repository: [StageGuard/GTNH-ICReactorWithOC](https://github.com/StageGuard/GTNH-ICReactorWithOC)

A separate community project, documented in Chinese, for automating an industrial nuclear reactor with OpenComputers. Its README lists automatic circulation of coolant cells, checks that spare coolant is available, and uses an energy-storage signal to stop nuclear generation when storage is full.

The public description is brief. Treat it as a lead for further inspection rather than a fully assessed controller; inspect the code and validate its exact reactor implementation before use.

---

## 3. Space Elevator and resource extraction

### 3.1 MEDINA — Modular Extraction and Dispatch Intelligence Network Array

Repository: [DanHulton/GTNH-Miner — `space-miner`](https://github.com/DanHulton/GTNH-Miner/tree/main/space-miner)

MEDINA automates GTNH Space Elevator mining. It watches ME stock levels, chooses asteroid targets, and loads the consumables needed by up to six Mining Modules in parallel.

**Main architecture**

- A broker computer coordinates the modules and presents the main dashboard.
- A dust telemetry node reports which dusts need replenishing.
- A hardware telemetry node reports drone and drill-kit availability.
- A fluid telemetry node reports plasma stock.
- Each Mining Module has an OC Adapter on its controller, another on its ME Interface, and a Transposer between the interface buffer and the input bus.
- A shared OC Database stores item fingerprints so that the loader can verify that the intended items were moved.

**What it does**

- Selects mining targets from configured stock thresholds and priorities.
- Supports threshold-based or rarity-based prioritisation.
- Prefers higher-tier drones while limiting how many modules can be assigned to one asteroid.
- Loads multiple modules concurrently without freezing the dashboard.
- Verifies loading by reading back item fingerprints and routes items by identity rather than assuming fixed ME Interface slot positions.
- Logs errors and provides per-module diagnostics.

The README describes version 1.5 / Broker MK3 and documents measured throughput improvements over an earlier blocking design. The quick start describes a Tier 3 broker computer, wireless networking, a screen, database, and the per-module adapters/transposers.

**Why it matters:** This is a complete resource-replenishment controller, not merely a mining-module toggle script. It links stock policy, asteroid choice, consumable logistics, and parallel dispatch.

### 3.2 `space-elevator-miner` in shinyashen's archive

Repository: [shinyashen/gtnh-oc-scripts](https://github.com/shinyashen/gtnh-oc-scripts)

A separate Space Elevator mining script set in a GTNH 2.9.0 deployment archive. The README describes a system that reads ME stock and requester targets, adjusts Space Elevator mining-module parameters, configures planetary / gas mining and batch settings, and reads settings back for validation. It can leave modules idle when no requester needs material.

This is not the same project as MEDINA. MEDINA is a separately documented multi-module broker architecture; the archive's miner is a snapshot of another implementation.

---

## 4. Production-line and late-game machine automation

### 4.1 GTNH-OC-Water-Line-Control

Repository: [Navatusein/GTNH-OC-Water-Line-Control](https://github.com/Navatusein/GTNH-OC-Water-Line-Control)

Automates a modular water-production line from T3 through T8. The player chooses which water grades/modules to manage; the script coordinates the selected line, exposes a simple menu, can send Discord notifications when equipment is out of service, and can update itself at startup.

**Version caveat:** The repository says its GTNH 2.9+ update is in beta testing. It also warns that GTNH 2.8+ allows Transposer fluid-transfer rates to be upgraded and specifies at least an LuV Fluid Regulator for the expected behavior. Follow the README for the exact build and machine arrangement.

### 4.2 GTNH-OC-Infusion-Control

Repository: [Navatusein/GTNH-OC-Infusion-Control](https://github.com/Navatusein/GTNH-OC-Infusion-Control)

Automates Thaumcraft Runic Matrix crafting.

- Checks whether the ingredients and required aspects are available in the dedicated AE2 subnet.
- Requests missing aspects from the main AE network.
- Starts infusion only when the required materials are present.
- Returns finished outputs to the main AE network.
- Uses AE patterns to define recipes and can send Discord error notifications.

The repository marks its GTNH 2.9+ update as beta. Treat the AE subnet layout and recipe configuration as part of the installation, not as optional details.

### 4.3 GTNH-OC-God-Forge-Control

Repository: [Navatusein/GTNH-OC-God-Forge-Control](https://github.com/Navatusein/GTNH-OC-God-Forge-Control)

Automates production of Degenerate Quark Gluon Plasma and Molten Magmatter using the Heliofusion Exoticizer. It can order missing plasmas itself, reducing the need to maintain numerous separate ME Level Maintainers. It also includes out-of-service notifications and automatic updates.

The repository says its GTNH 2.9+ update is in beta testing.

### 4.4 GTNH-OC-Black-Hole-Control

Repository: [Navatusein/GTNH-OC-Black-Hole-Control](https://github.com/Navatusein/GTNH-OC-Black-Hole-Control)

Automates crafting in the Pseudostable Black Hole Containment Field. It manages the space-time input needed to keep the process stable and includes a recipe-save mode intended to add the exact amount needed, avoiding unnecessary voiding. It also includes Discord notifications and automatic updates.

The repository says its GTNH 2.9+ update is in beta testing.

**Do not confuse it with** the `blackhole-compressor` script in shinyashen's archive. That is a different automation project with a different process and control sequence.

### 4.5 GTNH-OC-Teleposer-Control

Repository: [Navatusein/GTNH-OC-Teleposer-Control](https://github.com/Navatusein/GTNH-OC-Teleposer-Control)

A focused Blood Magic utility that automates moving the Teleposition Focus to the Teleposer. Its repository also describes Discord notifications when the system is out of service and automatic updates.

---

## 5. Wiki-published OC scripts and machine-specific guides

The GitHub catalogue is only one part of the ecosystem. GTNH Wiki guides also publish complete Lua snippets and wiring instructions, often for one specific multiblock. These should be catalogued separately: some are standalone programs, some are short scripts copied into an EEPROM, and some are automation designs that do not require OC at all.

### 5.1 Dissolution Tank Automation — exact fluid-ratio loading

Wiki guide: [Dissolution Tank Automation](https://gtnh.huijiwiki.com/wiki/%E6%BA%B6%E8%A7%A3%E7%BD%90%E8%87%AA%E5%8A%A8%E5%8C%96)

The Dissolution Tank checks the combined amounts of its two input fluids against the exact recipe ratio before starting. The guide documents two approaches:

- **Multiple input hatches:** choose hatch capacities so that, when filled, the total quantities of both fluids match the recipe ratio. The guide gives a monazite rare-earth slurry example requiring 90,000 L water for 9,000 L slurry (10:1). This is a mostly hardware-based solution, not an OC program.
- **OC microcontroller script (`distank5.lua`):** a compact script written to a Microcontroller EEPROM. It uses a Transposer to move exact fluid quantities from two source tanks into the two input hatches. It checks that both hatches are empty and both source tanks contain enough fluid before transferring. The guide describes it as requiring no powered computer or additional network cabling during operation; a normal OC computer is used to write the EEPROM.

**Important distinction:** the microcontroller method is not a full OpenOS application running continuously on a desktop computer. It is an embedded controller script. Its side numbers, Transposer orientation, and sleep interval may need adjustment to match the physical build and recipe/overclock. The wiki page states that its instructions target GTNH 2.9.0 and may differ from 2.9.3. Verify the current page and script before copying it into a live setup.

### 5.2 Purified Water Plant — integrated automation and dispatch

Wiki guides: [Water Plant State Controller](https://gtnh.huijiwiki.com/wiki/%E5%87%80%E5%8C%96%E6%B0%B4%E7%BA%BF/%E5%87%80%E5%8C%96%E6%B0%B4%E5%8E%82%E7%8A%B6%E6%80%81%E6%80%BB%E6%8E%A7) · [Water Line Automation Controller](https://gtnh.huijiwiki.com/wiki/%E6%8C%87%E5%8D%97%3A%E5%87%80%E5%8C%96%E6%B0%B4%E7%BA%BF/%E5%87%80%E5%8C%96%E6%B0%B4%E8%87%AA%E5%8A%A8%E5%8C%96%E6%80%BB%E6%8E%A7)

The wiki documents an OC-controlled distilled-water plant, with separate but interoperable layers:

- **Automation layer:** handles machine binding, side identification, timed input of fluids/materials, and multiple machines of the same tier.
- **State / dispatch layer:** reads stored energy from an Energy Hatch or laser hatch, reads each water tier's stock through an ME Interface, checks the plant's progress/disabled state, and issues parallelism and tier-selection recommendations or controls. The stated aim is to run several tiers together when power allows.

The wiki describes a single OC computer supervising the plant rather than requiring a separate computer for each water unit. It also notes that the two layers can be configured and enabled independently. Version notes differ between the two historical implementations; one page documents v5.0 and tests on 2.8.4 / 2.9.0-beta-3, while another notes a v4.6 build with a 2.9.0-beta-3 parallel-read issue. Check the latest wiki instructions rather than mixing code from the two variants.

### 5.3 Other wiki examples worth cataloguing

- [Extreme temperature fluctuation purification unit](https://gtnh.huijiwiki.com/wiki/%E5%87%80%E5%8C%96%E6%B0%B4%E7%BA%BF%2F%E6%9E%81%E7%AB%AF%E6%B8%A9%E5%BA%A6%E6%B3%A2%E5%8A%A8%E5%87%80%E5%8C%96%E5%8D%95%E5%85%83): an OC sequence reads machine progress and temperature/cycle state, then alternates plasma input and supercoolant transfer for three heat/cool cycles. The page warns that Transposer directions must be adapted to the build and reports testing on a 2.9.x beta.
- [Residual purification-agent degasser unit](https://gtnh.huijiwiki.com/wiki/%E5%87%80%E5%8C%96%E6%B0%B4%E7%BA%BF%2F%E6%AE%8B%E7%95%99%E5%87%80%E5%8C%96%E5%89%82%E9%99%A4%E6%B0%94%E6%9C%BA%E5%87%80%E5%8D%95%E5%85%83): uses OC to read a redstone signal level and decide whether to transfer a particular fluid, automating the staged input logic.
- [IC2 crop hybrid automation](https://gtnh.huijiwiki.com/wiki/%E5%9F%BA%E4%BA%8EOC%E7%9A%84IC2%E6%9D%82%E4%BA%A4%E8%87%AA%E5%8A%A8%E5%8C%96): a robot-focused tutorial explaining Lua control of robot movement and interaction for IC2 crop breeding. Compatibility with current crop systems should be checked separately.
- [Passive large-element replicator](https://gtnh.huijiwiki.com/wiki/%E6%8C%87%E5%8D%97%3A%E9%80%9A%E7%94%A8%E4%B8%8B%E5%8D%95/%E8%A2%AB%E5%8A%A8%E5%A4%A7%E5%85%83%E7%B4%A0%E5%A4%8D%E5%88%B6%E6%9C%BA): monitors AE stock and requester targets, then uses OC to configure a Data Orb Hatch's virtual circuits and trigger replication requests.

## 6. Farming, bees, and other robotic automation

### 5.1 GTNH-Auto-Bees

Repository: [v3rysp3d/GTNH-Auto-Bees](https://github.com/v3rysp3d/GTNH-Auto-Bees)

A proposed hands-off Forestry bee-breeding system using robots and GT Industrial Apiaries.

**Planned / documented behavior**

- The player requests a bee species by an identifier.
- The controller builds a mutation chain and assigns work to robot cells.
- Robots retrieve princesses and drones from ME, breed successive generations, analyse and purify offspring, and return pure stock to ME.
- It can manage foundation blocks and climate upgrades, and provides a GUI and optional Discord / JSON status reporting.

**Maturity warning:** The repository calls the project alpha and states that it has not yet been run on a live GTNH server. Its breeding logic has been simulated, but that is not equivalent to validating Industrial Apiary slots, robot behavior, or upgrades in-game. Consider it experimental.

### 5.2 GTNH-CropAutomation

Repository: [DylanTaylor1/GTNH-CropAutomation](https://github.com/DylanTaylor1/GTNH-CropAutomation)

A robot-based system for automating the older IC2 crop mechanic.

The main programs handle three broad jobs:

- **Tiering:** breed crops to discover or produce higher-tier varieties.
- **Stat improvement:** breed for better Growth, Gain, and Resistance values.
- **Spreading:** duplicate good crops into a storage farm for later harvesting.

The robot also maintains crop sticks and removes weeds. A Transvector Dislocator is used to move crops between working and storage areas.

**Major compatibility caution:** The GTNH `CropsNH` project explicitly removed OpenComputers integration. This crop-bot repository targets IC2 crops, so do not assume it works with a current CropsNH installation. Check the exact crop implementation in your GTNH build before building the farm around it.

---

## 6. General utilities and script collections

### 6.1 `oc-gtnh` — network and machine utilities

Repository: [lucemans/oc-gtnh](https://github.com/lucemans/oc-gtnh)

A broad set of OC tools rather than one automation script. The README lists:

| Program | Function |
|---|---|
| `ocup` | Fetches a manifest and installs selected programs. |
| `ocwatch` | Configurable dashboard for selected machines, with thresholds and actions. |
| `ocview` | Tablet-style view of satellites / the OC network. |
| `ocserve` | Headless background machine watcher and responder. |
| `ocping` | Tests network operation between endpoints. |
| `ocdebug` | Live browser for components, methods, and values. |
| `ocdump` | Creates and uploads a machine diagnostic dump; can include the network. |
| `occonnect` | Remote command shell to another computer through a proxy. |
| `ockeypad` | PIN lock using an OpenSecurity keypad. |
| `ocmkfs` / `ocinstall` | Create a floppy with selected programs, then install a recorded selection elsewhere. |
| `ocsweeper` / `octiles` | Minesweeper and 2048-style games. |
| `ocitems` | Lists Logistics Pipes items and fluids. |
| `ocagent` | Chat-connected AI agent that can query network status/logs and execute Lua through a harness/proxy. |

**Security warning:** `occonnect` provides remote command execution on a target computer. `ocagent` is documented as being able to execute Lua and interact with the OC network. Only expose these tools to trusted users, protect proxy/link keys, and avoid giving an AI or remote shell access to machines that control critical processes.

### 6.2 `shinyashen/gtnh-oc-scripts` — mixed automation archive

Repository: [shinyashen/gtnh-oc-scripts](https://github.com/shinyashen/gtnh-oc-scripts)

A personal archive of scripts used or adapted for GTNH 2.9.0. It is not a unified application; each entry has its own purpose and assumptions.

| Script | What it does | Notes |
|---|---|---|
| `dragonfarm` | Uses two robots to automate parts of the Ender Dragon ritual and collect the egg. | Ritual trigger is destructive; robot positioning and manual handling need to follow the README. |
| `blood-altar` | Automates Blood Magic altar inputs and outputs, blood-orb recharging, and optional acceleration blocks. | Separates altar operation from Well of Suffering acceleration to limit LP drain. |
| `oc-toolbox` | Touchscreen / keyboard menu for AE2 pattern utilities and an LSC power monitor. | Includes batch pattern creation/merging, fluid pattern conversion, gas substitution, and compression-recipe fixes. |
| `space-elevator-miner` | Reads stock/requester targets and adjusts mining module parameters. | Separate implementation from MEDINA. |
| `nuclear-cooler` | Controls IC2 reactor fuel/coolant replacement and overheat protection. | See reactor section above. |
| `blackhole-compressor` | Coordinates up to 16 metastable black-hole containment fields and their collapse sequence. | Follow the required stability-signal sequence; premature signal removal can destroy unstable contents. |

The archive is useful as a source of concrete GTNH-specific examples. It should not be treated as a general installer or as proof that every script is compatible with every GTNH revision. Some code is adapted from other projects; inspect individual provenance and licenses before reusing it.

### 6.3 EmingK/gtnh-oc-scripts — modular codebase / roadmap

Repository: [EmingK/gtnh-oc-scripts](https://github.com/EmingK/gtnh-oc-scripts)

A modular project intended to bundle reusable OC modules into in-game scripts. Its README roadmap mentions nuclear-reactor control, touchscreen support, a purified-water line, and Eye of Harmony automation. Those entries are presented as roadmap items, not as a promise that all four programs are already implemented and ready to deploy.

### 6.4 GTNH-OC-Lua-Documentation

Repository: [Navatusein/GTNH-OC-Lua-Documentation](https://github.com/Navatusein/GTNH-OC-Lua-Documentation)

A developer aid for VS Code and Lua Language Server. It supplies definitions, documentation, and autocomplete for GTNH-specific OpenComputers APIs and component types, including components such as robots, transposers, redstone, and other mod integrations.

The repository notes that some documentation was generated with AI and may contain errors. Use it to speed up development, but confirm method names, return values, and behavior against the actual GTNH build and in-game component APIs.

### 6.5 GTNH-OC-Web-Configurator

Repository: [Navatusein/GTNH-OC-Web-Configurator](https://github.com/Navatusein/GTNH-OC-Web-Configurator)

A helper for configuring compatible GTNH OC programs. A project can describe its configuration form using a YAML descriptor; the configurator then generates a Lua configuration file from the web form. It supports the workflow for projects such as the Navatusein machine controllers.

It is a configuration tool, not a machine controller in its own right.

---

## 8. Which projects are most relevant to a power-management system?

The projects above cover different layers of power management. They should not be conflated:

| Function | Most relevant examples | What they provide |
|---|---|---|
| Read power storage and trends | GTNH Craft Monitor; RemoteOC power plugin; GTNH-PowerDisplay; `oc-toolbox` LSC monitor | Current storage, charge/discharge rate, history, or a player HUD |
| Operate a specific generator class | GTNH Vacuum Reactor Controller; `nuclear-cooler`; `GTNH-ICReactorWithOC` | Reactor-specific controls, refuelling/coolant handling, and local protection |
| Coordinate production against stock | MEDINA; GTNH Craft Monitor stock rules | Dispatch based on requested resources or observed inventory |
| General machine supervision | `ocwatch` / `ocserve` from `oc-gtnh` | Configurable machine dashboards, thresholds, and responses |

**What I did not find in this scan:** a clearly documented, general-purpose GTNH OpenComputers controller that auto-discovers arbitrary generator and battery components, calculates the minimum required generator set, and dispatches generators by startup time and priority across a whole base. Existing examples tend to solve one of these narrower problems: display energy, control a particular reactor type, or schedule a specific production workflow.

That makes the projects useful references for component access, telemetry, configuration, and fail-safe patterns, but they are not drop-in substitutes for a central energy manager.

---

## 9. Compatibility, safety, and installation checklist

1. **Check the exact GTNH release and branch.** Some projects explicitly label their 2.9+ updates as beta. A repository being updated in 2026 does not automatically mean every released script works on every 2.9 build.
2. **Read the complete README and configuration before building hardware.** Component counts, adapter placement, ME subnet topology, Transposer transfer rate, and machine structure are often part of the program's assumptions.
3. **Treat reactor and black-hole automation as high risk.** Validate interlocks, redstone default states, failure modes, shutdown behavior, and recovery procedures. Keep independent protections where possible.
4. **Protect remote interfaces.** A web dashboard or wireless network can expose crafting or machine controls. Remote shells and AI agents can be substantially more powerful than dashboards.
5. **Do not assume legacy integration survives mod changes.** Crop automation is a concrete example: CropsNH removed OC integration, so an older IC2 crop bot may no longer fit the current crop system.
6. **Test in a copy or a non-critical setup first.** Confirm startup, normal operation, missing ingredients, network loss, computer reboot, and emergency stop.
7. **Inspect source and license before copying.** A script archive may contain adapted code, and its repository license may not automatically cover every bundled upstream file.

---

## 10. Research sources

The primary sources are the public repository pages and their READMEs. The links below are the starting points used for this catalogue.

- [GitHub OpenComputers topic](https://github.com/topics/opencomputers-mod) — public repository discovery; includes several GTNH-tagged projects.
- [GTNH Wiki — OpenComputers](https://gtnh.huijiwiki.com/wiki/OpenComputers)
- [GTNH Wiki — Dissolution Tank Automation](https://gtnh.huijiwiki.com/wiki/%E6%BA%B6%E8%A7%A3%E7%BD%90%E8%87%AA%E5%8A%A8%E5%8C%96)
- [GTNH Wiki — Water Plant State Controller](https://gtnh.huijiwiki.com/wiki/%E5%87%80%E5%8C%96%E6%B0%B4%E7%BA%BF/%E5%87%80%E5%8C%96%E6%B0%B4%E5%8E%82%E7%8A%B6%E6%80%81%E6%80%BB%E6%8E%A7)
- [GTNH Wiki — Water Line Automation Controller](https://gtnh.huijiwiki.com/wiki/%E6%8C%87%E5%8D%97%3A%E5%87%80%E5%8C%96%E6%B0%B4%E7%BA%BF/%E5%87%80%E5%8C%96%E6%B0%B4%E8%87%AA%E5%8A%A8%E5%8C%96%E6%80%BB%E6%8E%A7)
- [GTNH Wiki — IC2 crop hybrid automation](https://gtnh.huijiwiki.com/wiki/%E5%9F%BA%E4%BA%8EOC%E7%9A%84IC2%E6%9D%82%E4%BA%A4%E8%87%AA%E5%8A%A8%E5%8C%96)
- [GTNH Wiki — Passive large-element replicator](https://gtnh.huijiwiki.com/wiki/%E6%8C%87%E5%8D%97%3A%E9%80%9A%E7%94%A8%E4%B8%8B%E5%8D%95/%E8%A2%AB%E5%8A%A8%E5%A4%A7%E5%85%83%E7%B4%A0%E5%A4%8D%E5%88%B6%E6%9C%BA)
- [GTNH Craft Monitor](https://github.com/Maselkov/gtnh-craft-monitor)
- [RemoteOC-GTNH-AE2](https://github.com/z5882852/RemoteOC-GTNH-AE2)
- [GTNH-PowerDisplay](https://github.com/DylanTaylor1/GTNH-PowerDisplay)
- [GTNH Vacuum Reactor Controller](https://github.com/Sopel97/gtnh_vacuum_reactor)
- [MEDINA / GTNH-Miner](https://github.com/DanHulton/GTNH-Miner/tree/main/space-miner)
- [GTNH Water Line Control](https://github.com/Navatusein/GTNH-OC-Water-Line-Control)
- [GTNH Infusion Control](https://github.com/Navatusein/GTNH-OC-Infusion-Control)
- [GTNH God Forge Control](https://github.com/Navatusein/GTNH-OC-God-Forge-Control)
- [GTNH Black Hole Control](https://github.com/Navatusein/GTNH-OC-Black-Hole-Control)
- [GTNH Teleposer Control](https://github.com/Navatusein/GTNH-OC-Teleposer-Control)
- [GTNH Auto Bees](https://github.com/v3rysp3d/GTNH-Auto-Bees)
- [GTNH Crop Automation](https://github.com/DylanTaylor1/GTNH-CropAutomation)
- [CropsNH](https://github.com/GTNewHorizons/CropsNH) — compatibility context for OpenComputers crop integration.
- [GTNH Stocking](https://github.com/DylanTaylor1/GTNH-Stocking)
- [lucemans/oc-gtnh](https://github.com/lucemans/oc-gtnh)
- [shinyashen/gtnh-oc-scripts](https://github.com/shinyashen/gtnh-oc-scripts)
- [StageGuard/GTNH-ICReactorWithOC](https://github.com/StageGuard/GTNH-ICReactorWithOC)
- [EmingK/gtnh-oc-scripts](https://github.com/EmingK/gtnh-oc-scripts)
- [GTNH-OC-Lua-Documentation](https://github.com/Navatusein/GTNH-OC-Lua-Documentation)
- [GTNH-OC-Web-Configurator](https://github.com/Navatusein/GTNH-OC-Web-Configurator)

**Method:** I reviewed public repository descriptions, READMEs, and selected project documentation. I did not clone and execute every program in a GTNH instance, audit every Lua file, or verify each project against a live server. Treat compatibility and safety statements as repository-reported unless explicitly qualified above.
