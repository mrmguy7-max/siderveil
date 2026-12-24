// Exact authored data checkpoint; no executable rules or external references.
export const maps=[
  {
    "id": "exp-proto-circuit",
    "title": "The Meridian Keys",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 26
      },
      {
        "id": "rhome",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 26
      },
      {
        "id": "uplink",
        "type": "relay",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 12
      },
      {
        "id": "ruplink",
        "type": "relay",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 12
      },
      {
        "id": "key-north",
        "type": "relay",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 32
      },
      {
        "id": "lowlink",
        "type": "forge",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 9
      },
      {
        "id": "rlowlink",
        "type": "forge",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 9
      },
      {
        "id": "key-south",
        "type": "relay",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 32
      },
      {
        "id": "vault",
        "type": "vault",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 16
      },
      {
        "id": "rvault",
        "type": "vault",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 16
      },
      {
        "id": "wall",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 30
      },
      {
        "id": "north-cache",
        "type": "vault",
        "x": 0,
        "y": 0,
        "owner": null,
        "units": 16
      },
      {
        "id": "rnorth-cache",
        "type": "vault",
        "x": 1000,
        "y": 0,
        "owner": null,
        "units": 16
      },
      {
        "id": "south-cache",
        "type": "forge",
        "x": 0,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "rsouth-cache",
        "type": "forge",
        "x": 1000,
        "y": 1000,
        "owner": null,
        "units": 12
      }
    ],
    "edges": [
      {
        "id": "home-uplink",
        "from": "home",
        "to": "uplink",
        "ticks": 85
      },
      {
        "id": "rhome-ruplink",
        "from": "rhome",
        "to": "ruplink",
        "ticks": 85
      },
      {
        "id": "home-lowlink",
        "from": "home",
        "to": "lowlink",
        "ticks": 100
      },
      {
        "id": "rhome-rlowlink",
        "from": "rhome",
        "to": "rlowlink",
        "ticks": 100
      },
      {
        "id": "home-vault",
        "from": "home",
        "to": "vault",
        "ticks": 75
      },
      {
        "id": "rhome-rvault",
        "from": "rhome",
        "to": "rvault",
        "ticks": 75
      },
      {
        "id": "key-north-uplink",
        "from": "uplink",
        "to": "key-north",
        "ticks": 95
      },
      {
        "id": "key-north-ruplink",
        "from": "ruplink",
        "to": "key-north",
        "ticks": 95
      },
      {
        "id": "key-south-lowlink",
        "from": "lowlink",
        "to": "key-south",
        "ticks": 90
      },
      {
        "id": "key-south-rlowlink",
        "from": "rlowlink",
        "to": "key-south",
        "ticks": 90
      },
      {
        "id": "key-north-wall",
        "from": "key-north",
        "to": "wall",
        "ticks": 90
      },
      {
        "id": "key-south-wall",
        "from": "key-south",
        "to": "wall",
        "ticks": 90
      },
      {
        "id": "vault-wall",
        "from": "vault",
        "to": "wall",
        "ticks": 85
      },
      {
        "id": "rvault-wall",
        "from": "rvault",
        "to": "wall",
        "ticks": 85
      },
      {
        "id": "uplink-vault",
        "from": "uplink",
        "to": "vault",
        "ticks": 70
      },
      {
        "id": "ruplink-rvault",
        "from": "ruplink",
        "to": "rvault",
        "ticks": 70
      },
      {
        "id": "lowlink-vault",
        "from": "lowlink",
        "to": "vault",
        "ticks": 70
      },
      {
        "id": "rlowlink-rvault",
        "from": "rlowlink",
        "to": "rvault",
        "ticks": 70
      },
      {
        "id": "home-north-cache",
        "from": "home",
        "to": "north-cache",
        "ticks": 72
      },
      {
        "id": "rhome-rnorth-cache",
        "from": "rhome",
        "to": "rnorth-cache",
        "ticks": 72
      },
      {
        "id": "north-cache-uplink",
        "from": "north-cache",
        "to": "uplink",
        "ticks": 74
      },
      {
        "id": "rnorth-cache-ruplink",
        "from": "rnorth-cache",
        "to": "ruplink",
        "ticks": 74
      },
      {
        "id": "home-south-cache",
        "from": "home",
        "to": "south-cache",
        "ticks": 74
      },
      {
        "id": "rhome-rsouth-cache",
        "from": "rhome",
        "to": "rsouth-cache",
        "ticks": 74
      },
      {
        "id": "lowlink-south-cache",
        "from": "south-cache",
        "to": "lowlink",
        "ticks": 72
      },
      {
        "id": "rlowlink-rsouth-cache",
        "from": "rsouth-cache",
        "to": "rlowlink",
        "ticks": 72
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "key-north",
        "wall",
        "key-south"
      ],
      "scoreGoal": 80,
      "periodTicks": 20
    }
  },
  {
    "id": "exp-proto-commit",
    "title": "The Umbral Passage",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "rhome",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "launch",
        "type": "vault",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "rlaunch",
        "type": "vault",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "lastdock",
        "type": "relay",
        "x": 0,
        "y": 1000,
        "owner": "teal",
        "units": 6
      },
      {
        "id": "rlastdock",
        "type": "relay",
        "x": 1000,
        "y": 1000,
        "owner": "copper",
        "units": 6
      },
      {
        "id": "drift",
        "type": "forge",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 10
      },
      {
        "id": "rdrift",
        "type": "forge",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 10
      },
      {
        "id": "north",
        "type": "bastion",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 34
      },
      {
        "id": "channel",
        "type": "relay",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 12
      },
      {
        "id": "rchannel",
        "type": "relay",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 12
      },
      {
        "id": "depot",
        "type": "vault",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 35
      },
      {
        "id": "shoal",
        "type": "forge",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "rshoal",
        "type": "forge",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "south",
        "type": "relay",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 24
      }
    ],
    "edges": [
      {
        "id": "home-launch",
        "from": "home",
        "to": "launch",
        "ticks": 80
      },
      {
        "id": "rhome-rlaunch",
        "from": "rhome",
        "to": "rlaunch",
        "ticks": 80
      },
      {
        "id": "home-lastdock",
        "from": "home",
        "to": "lastdock",
        "ticks": 80
      },
      {
        "id": "rhome-rlastdock",
        "from": "rhome",
        "to": "rlastdock",
        "ticks": 80
      },
      {
        "id": "drift-launch",
        "from": "launch",
        "to": "drift",
        "ticks": 100
      },
      {
        "id": "rdrift-rlaunch",
        "from": "rlaunch",
        "to": "rdrift",
        "ticks": 100
      },
      {
        "id": "drift-north",
        "from": "drift",
        "to": "north",
        "ticks": 90,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 45,
          "offset": 0
        }
      },
      {
        "id": "north-rdrift",
        "from": "rdrift",
        "to": "north",
        "ticks": 90,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 45,
          "offset": 0
        }
      },
      {
        "id": "channel-home",
        "from": "home",
        "to": "channel",
        "ticks": 76
      },
      {
        "id": "rchannel-rhome",
        "from": "rhome",
        "to": "rchannel",
        "ticks": 76
      },
      {
        "id": "channel-depot",
        "from": "channel",
        "to": "depot",
        "ticks": 92
      },
      {
        "id": "depot-rchannel",
        "from": "rchannel",
        "to": "depot",
        "ticks": 92
      },
      {
        "id": "lastdock-shoal",
        "from": "lastdock",
        "to": "shoal",
        "ticks": 90
      },
      {
        "id": "rlastdock-rshoal",
        "from": "rlastdock",
        "to": "rshoal",
        "ticks": 90
      },
      {
        "id": "shoal-south",
        "from": "shoal",
        "to": "south",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 42,
          "offset": 120
        }
      },
      {
        "id": "rshoal-south",
        "from": "rshoal",
        "to": "south",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 42,
          "offset": 120
        }
      },
      {
        "id": "depot-north",
        "from": "north",
        "to": "depot",
        "ticks": 88
      },
      {
        "id": "depot-south",
        "from": "depot",
        "to": "south",
        "ticks": 90
      },
      {
        "id": "channel-drift",
        "from": "drift",
        "to": "channel",
        "ticks": 76
      },
      {
        "id": "rchannel-rdrift",
        "from": "rdrift",
        "to": "rchannel",
        "ticks": 76
      },
      {
        "id": "channel-shoal",
        "from": "channel",
        "to": "shoal",
        "ticks": 76
      },
      {
        "id": "rchannel-rshoal",
        "from": "rchannel",
        "to": "rshoal",
        "ticks": 76
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "depot"
      ],
      "scoreGoal": 85,
      "minGarrison": 10
    }
  },
  {
    "id": "exp-proto-final",
    "title": "The Ashen Crown",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home",
        "type": "core",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 22
      },
      {
        "id": "rhome",
        "type": "core",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 22
      },
      {
        "id": "root",
        "type": "core",
        "x": 0,
        "y": 1000,
        "owner": "teal",
        "units": 14
      },
      {
        "id": "rroot",
        "type": "core",
        "x": 1000,
        "y": 1000,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "link",
        "type": "relay",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "rlink",
        "type": "relay",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "nforge",
        "type": "forge",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 10
      },
      {
        "id": "rnforge",
        "type": "forge",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 10
      },
      {
        "id": "north",
        "type": "bastion",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 34
      },
      {
        "id": "vault",
        "type": "vault",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 18
      },
      {
        "id": "rvault",
        "type": "vault",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 18
      },
      {
        "id": "crown",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 38
      },
      {
        "id": "sforge",
        "type": "forge",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "rsforge",
        "type": "forge",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "south",
        "type": "relay",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 22
      }
    ],
    "edges": [
      {
        "id": "home-link",
        "from": "home",
        "to": "link",
        "ticks": 90
      },
      {
        "id": "rhome-rlink",
        "from": "rhome",
        "to": "rlink",
        "ticks": 90
      },
      {
        "id": "link-root",
        "from": "root",
        "to": "link",
        "ticks": 90
      },
      {
        "id": "rlink-rroot",
        "from": "rroot",
        "to": "rlink",
        "ticks": 90
      },
      {
        "id": "home-nforge",
        "from": "home",
        "to": "nforge",
        "ticks": 80
      },
      {
        "id": "rhome-rnforge",
        "from": "rhome",
        "to": "rnforge",
        "ticks": 80
      },
      {
        "id": "root-sforge",
        "from": "root",
        "to": "sforge",
        "ticks": 84
      },
      {
        "id": "rroot-rsforge",
        "from": "rroot",
        "to": "rsforge",
        "ticks": 84
      },
      {
        "id": "link-vault",
        "from": "link",
        "to": "vault",
        "ticks": 100
      },
      {
        "id": "rlink-rvault",
        "from": "rlink",
        "to": "rvault",
        "ticks": 100
      },
      {
        "id": "crown-vault",
        "from": "vault",
        "to": "crown",
        "ticks": 84
      },
      {
        "id": "crown-rvault",
        "from": "rvault",
        "to": "crown",
        "ticks": 84
      },
      {
        "id": "nforge-north",
        "from": "nforge",
        "to": "north",
        "ticks": 85
      },
      {
        "id": "north-rnforge",
        "from": "rnforge",
        "to": "north",
        "ticks": 85
      },
      {
        "id": "sforge-south",
        "from": "sforge",
        "to": "south",
        "ticks": 88
      },
      {
        "id": "rsforge-south",
        "from": "rsforge",
        "to": "south",
        "ticks": 88
      },
      {
        "id": "crown-north",
        "from": "north",
        "to": "crown",
        "ticks": 100
      },
      {
        "id": "crown-south",
        "from": "south",
        "to": "crown",
        "ticks": 100
      },
      {
        "id": "nforge-vault",
        "from": "nforge",
        "to": "vault",
        "ticks": 80
      },
      {
        "id": "rnforge-rvault",
        "from": "rnforge",
        "to": "rvault",
        "ticks": 80
      },
      {
        "id": "sforge-vault",
        "from": "sforge",
        "to": "vault",
        "ticks": 80
      },
      {
        "id": "rsforge-rvault",
        "from": "rsforge",
        "to": "rvault",
        "ticks": 80
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "crown",
        "south"
      ],
      "ticks": 600
    }
  },
  {
    "id": "foundry-2-a",
    "title": "Sparks in the Ash",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 25
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 25
      },
      {
        "id": "north-l",
        "type": "forge",
        "x": 240,
        "y": 0,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "north-r",
        "type": "forge",
        "x": 760,
        "y": 0,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "south-l",
        "type": "vault",
        "x": 240,
        "y": 1000,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "south-r",
        "type": "vault",
        "x": 760,
        "y": 1000,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "join-l",
        "type": "relay",
        "x": 240,
        "y": 500,
        "owner": null,
        "units": 15
      },
      {
        "id": "join-r",
        "type": "relay",
        "x": 760,
        "y": 500,
        "owner": null,
        "units": 15
      },
      {
        "id": "northstep-l",
        "type": "relay",
        "x": 0,
        "y": 0,
        "owner": null,
        "units": 12
      },
      {
        "id": "northstep-r",
        "type": "relay",
        "x": 1000,
        "y": 0,
        "owner": null,
        "units": 12
      },
      {
        "id": "southstep-l",
        "type": "relay",
        "x": 0,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "southstep-r",
        "type": "relay",
        "x": 1000,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "north-key",
        "type": "relay",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 27
      },
      {
        "id": "bridge-key",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 28
      },
      {
        "id": "south-key",
        "type": "relay",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 27
      }
    ],
    "edges": [
      {
        "id": "home-l-northstep-l",
        "from": "home-l",
        "to": "northstep-l",
        "ticks": 76
      },
      {
        "id": "home-r-northstep-r",
        "from": "home-r",
        "to": "northstep-r",
        "ticks": 76
      },
      {
        "id": "home-l-southstep-l",
        "from": "home-l",
        "to": "southstep-l",
        "ticks": 76
      },
      {
        "id": "home-r-southstep-r",
        "from": "home-r",
        "to": "southstep-r",
        "ticks": 76
      },
      {
        "id": "home-l-join-l",
        "from": "home-l",
        "to": "join-l",
        "ticks": 60
      },
      {
        "id": "home-r-join-r",
        "from": "home-r",
        "to": "join-r",
        "ticks": 60
      },
      {
        "id": "north-l-northstep-l",
        "from": "northstep-l",
        "to": "north-l",
        "ticks": 67
      },
      {
        "id": "north-r-northstep-r",
        "from": "northstep-r",
        "to": "north-r",
        "ticks": 67
      },
      {
        "id": "south-l-southstep-l",
        "from": "southstep-l",
        "to": "south-l",
        "ticks": 67
      },
      {
        "id": "south-r-southstep-r",
        "from": "southstep-r",
        "to": "south-r",
        "ticks": 67
      },
      {
        "id": "join-l-north-l",
        "from": "north-l",
        "to": "join-l",
        "ticks": 84
      },
      {
        "id": "join-r-north-r",
        "from": "north-r",
        "to": "join-r",
        "ticks": 84
      },
      {
        "id": "join-l-south-l",
        "from": "south-l",
        "to": "join-l",
        "ticks": 84
      },
      {
        "id": "join-r-south-r",
        "from": "south-r",
        "to": "join-r",
        "ticks": 84
      },
      {
        "id": "north-key-north-l",
        "from": "north-l",
        "to": "north-key",
        "ticks": 83
      },
      {
        "id": "north-key-north-r",
        "from": "north-r",
        "to": "north-key",
        "ticks": 83
      },
      {
        "id": "south-key-south-l",
        "from": "south-l",
        "to": "south-key",
        "ticks": 83
      },
      {
        "id": "south-key-south-r",
        "from": "south-r",
        "to": "south-key",
        "ticks": 83
      },
      {
        "id": "bridge-key-join-l",
        "from": "join-l",
        "to": "bridge-key",
        "ticks": 76
      },
      {
        "id": "bridge-key-join-r",
        "from": "join-r",
        "to": "bridge-key",
        "ticks": 76
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "north-key",
        "bridge-key",
        "south-key"
      ],
      "scoreGoal": 80,
      "periodTicks": 20
    }
  },
  {
    "id": "foundry-2-b",
    "title": "Twin Crucibles",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 510,
        "owner": "teal",
        "units": 32
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 510,
        "owner": "copper",
        "units": 32
      },
      {
        "id": "roof-l",
        "type": "relay",
        "x": 190,
        "y": 0,
        "owner": null,
        "units": 10
      },
      {
        "id": "roof-r",
        "type": "relay",
        "x": 810,
        "y": 0,
        "owner": null,
        "units": 10
      },
      {
        "id": "basin-l",
        "type": "forge",
        "x": 190,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "basin-r",
        "type": "forge",
        "x": 810,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "keep-l",
        "type": "bastion",
        "x": 365,
        "y": 510,
        "owner": null,
        "units": 18
      },
      {
        "id": "keep-r",
        "type": "bastion",
        "x": 635,
        "y": 510,
        "owner": null,
        "units": 18
      },
      {
        "id": "nforge-l",
        "type": "forge",
        "x": 345,
        "y": 0,
        "owner": null,
        "units": 14
      },
      {
        "id": "nforge-r",
        "type": "forge",
        "x": 655,
        "y": 0,
        "owner": null,
        "units": 14
      },
      {
        "id": "sforge-l",
        "type": "vault",
        "x": 345,
        "y": 1000,
        "owner": null,
        "units": 18
      },
      {
        "id": "sforge-r",
        "type": "vault",
        "x": 655,
        "y": 1000,
        "owner": null,
        "units": 18
      },
      {
        "id": "upper",
        "type": "forge",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 24
      },
      {
        "id": "anvil",
        "type": "bastion",
        "x": 500,
        "y": 510,
        "owner": null,
        "units": 34
      },
      {
        "id": "lower",
        "type": "forge",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 24
      }
    ],
    "edges": [
      {
        "id": "home-l-roof-l",
        "from": "home-l",
        "to": "roof-l",
        "ticks": 86
      },
      {
        "id": "home-r-roof-r",
        "from": "home-r",
        "to": "roof-r",
        "ticks": 86
      },
      {
        "id": "basin-l-home-l",
        "from": "home-l",
        "to": "basin-l",
        "ticks": 76
      },
      {
        "id": "basin-r-home-r",
        "from": "home-r",
        "to": "basin-r",
        "ticks": 76
      },
      {
        "id": "nforge-l-roof-l",
        "from": "roof-l",
        "to": "nforge-l",
        "ticks": 74
      },
      {
        "id": "nforge-r-roof-r",
        "from": "roof-r",
        "to": "nforge-r",
        "ticks": 74
      },
      {
        "id": "basin-l-sforge-l",
        "from": "basin-l",
        "to": "sforge-l",
        "ticks": 74
      },
      {
        "id": "basin-r-sforge-r",
        "from": "basin-r",
        "to": "sforge-r",
        "ticks": 74
      },
      {
        "id": "anvil-keep-l",
        "from": "keep-l",
        "to": "anvil",
        "ticks": 53
      },
      {
        "id": "anvil-keep-r",
        "from": "keep-r",
        "to": "anvil",
        "ticks": 53
      },
      {
        "id": "nforge-l-upper",
        "from": "nforge-l",
        "to": "upper",
        "ticks": 72
      },
      {
        "id": "nforge-r-upper",
        "from": "nforge-r",
        "to": "upper",
        "ticks": 72
      },
      {
        "id": "lower-sforge-l",
        "from": "sforge-l",
        "to": "lower",
        "ticks": 64
      },
      {
        "id": "lower-sforge-r",
        "from": "sforge-r",
        "to": "lower",
        "ticks": 64
      },
      {
        "id": "keep-l-roof-l",
        "from": "roof-l",
        "to": "keep-l",
        "ticks": 76
      },
      {
        "id": "keep-r-roof-r",
        "from": "roof-r",
        "to": "keep-r",
        "ticks": 76
      },
      {
        "id": "basin-l-keep-l",
        "from": "basin-l",
        "to": "keep-l",
        "ticks": 76
      },
      {
        "id": "basin-r-keep-r",
        "from": "basin-r",
        "to": "keep-r",
        "ticks": 76
      },
      {
        "id": "anvil-upper",
        "from": "upper",
        "to": "anvil",
        "ticks": 92
      },
      {
        "id": "anvil-lower",
        "from": "lower",
        "to": "anvil",
        "ticks": 92
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "upper",
        "lower"
      ],
      "ticks": 600
    }
  },
  {
    "id": "foundry-3-a",
    "title": "Quenching Current",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 28
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 28
      },
      {
        "id": "reservoir-l",
        "type": "vault",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "reservoir-r",
        "type": "vault",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "field-l",
        "type": "forge",
        "x": 0,
        "y": 1000,
        "owner": null,
        "units": 9
      },
      {
        "id": "field-r",
        "type": "forge",
        "x": 1000,
        "y": 1000,
        "owner": null,
        "units": 9
      },
      {
        "id": "north-l",
        "type": "bastion",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 16
      },
      {
        "id": "north-r",
        "type": "bastion",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 16
      },
      {
        "id": "current-l",
        "type": "relay",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 13
      },
      {
        "id": "current-r",
        "type": "relay",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 13
      },
      {
        "id": "south-l",
        "type": "forge",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 11
      },
      {
        "id": "south-r",
        "type": "forge",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 11
      },
      {
        "id": "upper",
        "type": "relay",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 24
      },
      {
        "id": "quench",
        "type": "vault",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 36
      },
      {
        "id": "lower",
        "type": "relay",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 23
      }
    ],
    "edges": [
      {
        "id": "home-l-reservoir-l",
        "from": "home-l",
        "to": "reservoir-l",
        "ticks": 78
      },
      {
        "id": "home-r-reservoir-r",
        "from": "home-r",
        "to": "reservoir-r",
        "ticks": 78
      },
      {
        "id": "field-l-home-l",
        "from": "home-l",
        "to": "field-l",
        "ticks": 80
      },
      {
        "id": "field-r-home-r",
        "from": "home-r",
        "to": "field-r",
        "ticks": 80
      },
      {
        "id": "north-l-reservoir-l",
        "from": "reservoir-l",
        "to": "north-l",
        "ticks": 82
      },
      {
        "id": "north-r-reservoir-r",
        "from": "reservoir-r",
        "to": "north-r",
        "ticks": 82
      },
      {
        "id": "field-l-south-l",
        "from": "field-l",
        "to": "south-l",
        "ticks": 82
      },
      {
        "id": "field-r-south-r",
        "from": "field-r",
        "to": "south-r",
        "ticks": 82
      },
      {
        "id": "current-l-home-l",
        "from": "home-l",
        "to": "current-l",
        "ticks": 72
      },
      {
        "id": "current-r-home-r",
        "from": "home-r",
        "to": "current-r",
        "ticks": 72
      },
      {
        "id": "current-l-quench",
        "from": "current-l",
        "to": "quench",
        "ticks": 106,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 42,
          "offset": 0
        }
      },
      {
        "id": "current-r-quench",
        "from": "current-r",
        "to": "quench",
        "ticks": 106,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 42,
          "offset": 0
        }
      },
      {
        "id": "north-l-upper",
        "from": "north-l",
        "to": "upper",
        "ticks": 94
      },
      {
        "id": "north-r-upper",
        "from": "north-r",
        "to": "upper",
        "ticks": 94
      },
      {
        "id": "lower-south-l",
        "from": "south-l",
        "to": "lower",
        "ticks": 94,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 46,
          "offset": 120
        }
      },
      {
        "id": "lower-south-r",
        "from": "south-r",
        "to": "lower",
        "ticks": 94,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 46,
          "offset": 120
        }
      },
      {
        "id": "current-l-north-l",
        "from": "north-l",
        "to": "current-l",
        "ticks": 80
      },
      {
        "id": "current-r-north-r",
        "from": "north-r",
        "to": "current-r",
        "ticks": 80
      },
      {
        "id": "current-l-south-l",
        "from": "south-l",
        "to": "current-l",
        "ticks": 80
      },
      {
        "id": "current-r-south-r",
        "from": "south-r",
        "to": "current-r",
        "ticks": 80
      },
      {
        "id": "quench-upper",
        "from": "upper",
        "to": "quench",
        "ticks": 86
      },
      {
        "id": "lower-quench",
        "from": "lower",
        "to": "quench",
        "ticks": 86
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "quench"
      ],
      "scoreGoal": 85,
      "minGarrison": 10
    }
  },
  {
    "id": "foundry-3-b",
    "title": "Oblique Hammer",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 1000,
        "owner": "teal",
        "units": 28
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 1000,
        "owner": "copper",
        "units": 28
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "root-l",
        "type": "relay",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "root-r",
        "type": "relay",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 12
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 12
      },
      {
        "id": "gate-l",
        "type": "bastion",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 20
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 20
      },
      {
        "id": "lower-l",
        "type": "vault",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 19
      },
      {
        "id": "lower-r",
        "type": "vault",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 19
      },
      {
        "id": "hammer",
        "type": "bastion",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 34
      },
      {
        "id": "shaft",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 22
      },
      {
        "id": "foot",
        "type": "vault",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 30
      }
    ],
    "edges": [
      {
        "id": "home-l-root-l",
        "from": "home-l",
        "to": "root-l",
        "ticks": 68
      },
      {
        "id": "home-r-root-r",
        "from": "home-r",
        "to": "root-r",
        "ticks": 68
      },
      {
        "id": "forge-l-root-l",
        "from": "forge-l",
        "to": "root-l",
        "ticks": 67
      },
      {
        "id": "forge-r-root-r",
        "from": "forge-r",
        "to": "root-r",
        "ticks": 67
      },
      {
        "id": "forge-l-north-l",
        "from": "forge-l",
        "to": "north-l",
        "ticks": 80
      },
      {
        "id": "forge-r-north-r",
        "from": "forge-r",
        "to": "north-r",
        "ticks": 80
      },
      {
        "id": "gate-l-root-l",
        "from": "root-l",
        "to": "gate-l",
        "ticks": 82
      },
      {
        "id": "gate-r-root-r",
        "from": "root-r",
        "to": "gate-r",
        "ticks": 82
      },
      {
        "id": "home-l-lower-l",
        "from": "home-l",
        "to": "lower-l",
        "ticks": 80
      },
      {
        "id": "home-r-lower-r",
        "from": "home-r",
        "to": "lower-r",
        "ticks": 80
      },
      {
        "id": "hammer-north-l",
        "from": "north-l",
        "to": "hammer",
        "ticks": 70
      },
      {
        "id": "hammer-north-r",
        "from": "north-r",
        "to": "hammer",
        "ticks": 70
      },
      {
        "id": "gate-l-shaft",
        "from": "gate-l",
        "to": "shaft",
        "ticks": 90
      },
      {
        "id": "gate-r-shaft",
        "from": "gate-r",
        "to": "shaft",
        "ticks": 90
      },
      {
        "id": "foot-lower-l",
        "from": "lower-l",
        "to": "foot",
        "ticks": 73
      },
      {
        "id": "foot-lower-r",
        "from": "lower-r",
        "to": "foot",
        "ticks": 73
      },
      {
        "id": "gate-l-north-l",
        "from": "gate-l",
        "to": "north-l",
        "ticks": 80
      },
      {
        "id": "gate-r-north-r",
        "from": "gate-r",
        "to": "north-r",
        "ticks": 80
      },
      {
        "id": "gate-l-lower-l",
        "from": "gate-l",
        "to": "lower-l",
        "ticks": 80
      },
      {
        "id": "gate-r-lower-r",
        "from": "gate-r",
        "to": "lower-r",
        "ticks": 80
      },
      {
        "id": "hammer-shaft",
        "from": "hammer",
        "to": "shaft",
        "ticks": 90
      }
    ],
    "objective": {
      "kind": "conquest"
    }
  },
  {
    "id": "foundry-4-a",
    "title": "The Rivet Array",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 27
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 27
      },
      {
        "id": "top-l",
        "type": "relay",
        "x": 0,
        "y": 0,
        "owner": null,
        "units": 8
      },
      {
        "id": "top-r",
        "type": "relay",
        "x": 1000,
        "y": 0,
        "owner": null,
        "units": 8
      },
      {
        "id": "bottom-l",
        "type": "forge",
        "x": 0,
        "y": 1000,
        "owner": null,
        "units": 11
      },
      {
        "id": "bottom-r",
        "type": "forge",
        "x": 1000,
        "y": 1000,
        "owner": null,
        "units": 11
      },
      {
        "id": "roof-l",
        "type": "bastion",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 15
      },
      {
        "id": "roof-r",
        "type": "bastion",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 15
      },
      {
        "id": "bank-l",
        "type": "vault",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "bank-r",
        "type": "vault",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "foot-l",
        "type": "relay",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 10
      },
      {
        "id": "foot-r",
        "type": "relay",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 10
      },
      {
        "id": "rivet-a",
        "type": "relay",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 24
      },
      {
        "id": "rivet-b",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 24
      },
      {
        "id": "rivet-c",
        "type": "relay",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 24
      }
    ],
    "edges": [
      {
        "id": "home-l-top-l",
        "from": "home-l",
        "to": "top-l",
        "ticks": 64
      },
      {
        "id": "home-r-top-r",
        "from": "home-r",
        "to": "top-r",
        "ticks": 64
      },
      {
        "id": "bottom-l-home-l",
        "from": "home-l",
        "to": "bottom-l",
        "ticks": 80
      },
      {
        "id": "bottom-r-home-r",
        "from": "home-r",
        "to": "bottom-r",
        "ticks": 80
      },
      {
        "id": "roof-l-top-l",
        "from": "top-l",
        "to": "roof-l",
        "ticks": 75
      },
      {
        "id": "roof-r-top-r",
        "from": "top-r",
        "to": "roof-r",
        "ticks": 75
      },
      {
        "id": "bottom-l-foot-l",
        "from": "bottom-l",
        "to": "foot-l",
        "ticks": 72
      },
      {
        "id": "bottom-r-foot-r",
        "from": "bottom-r",
        "to": "foot-r",
        "ticks": 72
      },
      {
        "id": "bank-l-home-l",
        "from": "home-l",
        "to": "bank-l",
        "ticks": 90
      },
      {
        "id": "bank-r-home-r",
        "from": "home-r",
        "to": "bank-r",
        "ticks": 90
      },
      {
        "id": "rivet-a-roof-l",
        "from": "roof-l",
        "to": "rivet-a",
        "ticks": 72
      },
      {
        "id": "rivet-a-roof-r",
        "from": "roof-r",
        "to": "rivet-a",
        "ticks": 72
      },
      {
        "id": "foot-l-rivet-c",
        "from": "foot-l",
        "to": "rivet-c",
        "ticks": 68
      },
      {
        "id": "foot-r-rivet-c",
        "from": "foot-r",
        "to": "rivet-c",
        "ticks": 68
      },
      {
        "id": "bank-l-roof-l",
        "from": "bank-l",
        "to": "roof-l",
        "ticks": 76
      },
      {
        "id": "bank-r-roof-r",
        "from": "bank-r",
        "to": "roof-r",
        "ticks": 76
      },
      {
        "id": "bank-l-foot-l",
        "from": "bank-l",
        "to": "foot-l",
        "ticks": 76
      },
      {
        "id": "bank-r-foot-r",
        "from": "bank-r",
        "to": "foot-r",
        "ticks": 76
      },
      {
        "id": "rivet-a-rivet-b",
        "from": "rivet-a",
        "to": "rivet-b",
        "ticks": 92
      },
      {
        "id": "rivet-b-rivet-c",
        "from": "rivet-b",
        "to": "rivet-c",
        "ticks": 92
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "rivet-a",
        "rivet-b",
        "rivet-c"
      ],
      "scoreGoal": 80,
      "periodTicks": 20
    }
  },
  {
    "id": "foundry-4-b",
    "title": "The Broken Mold",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 28
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 28
      },
      {
        "id": "roof-l",
        "type": "forge",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "roof-r",
        "type": "forge",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "foot-l",
        "type": "forge",
        "x": 0,
        "y": 1000,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "foot-r",
        "type": "forge",
        "x": 1000,
        "y": 1000,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "arch-l",
        "type": "relay",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 13
      },
      {
        "id": "arch-r",
        "type": "relay",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 13
      },
      {
        "id": "mold-l",
        "type": "vault",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 18
      },
      {
        "id": "mold-r",
        "type": "vault",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 18
      },
      {
        "id": "ledge-l",
        "type": "bastion",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 16
      },
      {
        "id": "ledge-r",
        "type": "bastion",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 16
      },
      {
        "id": "upper",
        "type": "relay",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 25
      },
      {
        "id": "center",
        "type": "vault",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 27
      },
      {
        "id": "lower",
        "type": "bastion",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 30
      }
    ],
    "edges": [
      {
        "id": "home-l-roof-l",
        "from": "home-l",
        "to": "roof-l",
        "ticks": 70
      },
      {
        "id": "home-r-roof-r",
        "from": "home-r",
        "to": "roof-r",
        "ticks": 70
      },
      {
        "id": "foot-l-home-l",
        "from": "home-l",
        "to": "foot-l",
        "ticks": 70
      },
      {
        "id": "foot-r-home-r",
        "from": "home-r",
        "to": "foot-r",
        "ticks": 70
      },
      {
        "id": "arch-l-roof-l",
        "from": "roof-l",
        "to": "arch-l",
        "ticks": 76
      },
      {
        "id": "arch-r-roof-r",
        "from": "roof-r",
        "to": "arch-r",
        "ticks": 76
      },
      {
        "id": "foot-l-ledge-l",
        "from": "foot-l",
        "to": "ledge-l",
        "ticks": 78
      },
      {
        "id": "foot-r-ledge-r",
        "from": "foot-r",
        "to": "ledge-r",
        "ticks": 78
      },
      {
        "id": "arch-l-upper",
        "from": "arch-l",
        "to": "upper",
        "ticks": 74
      },
      {
        "id": "arch-r-upper",
        "from": "arch-r",
        "to": "upper",
        "ticks": 74
      },
      {
        "id": "ledge-l-lower",
        "from": "ledge-l",
        "to": "lower",
        "ticks": 74
      },
      {
        "id": "ledge-r-lower",
        "from": "ledge-r",
        "to": "lower",
        "ticks": 74
      },
      {
        "id": "center-mold-l",
        "from": "mold-l",
        "to": "center",
        "ticks": 80
      },
      {
        "id": "center-mold-r",
        "from": "mold-r",
        "to": "center",
        "ticks": 80
      },
      {
        "id": "arch-l-mold-l",
        "from": "arch-l",
        "to": "mold-l",
        "ticks": 76
      },
      {
        "id": "arch-r-mold-r",
        "from": "arch-r",
        "to": "mold-r",
        "ticks": 76
      },
      {
        "id": "ledge-l-mold-l",
        "from": "ledge-l",
        "to": "mold-l",
        "ticks": 76
      },
      {
        "id": "ledge-r-mold-r",
        "from": "ledge-r",
        "to": "mold-r",
        "ticks": 76
      },
      {
        "id": "center-upper",
        "from": "upper",
        "to": "center",
        "ticks": 110
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "center",
        "lower"
      ],
      "ticks": 650
    }
  },
  {
    "id": "foundry-5-a",
    "title": "The Molten Bridge",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 34
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 34
      },
      {
        "id": "gate-l",
        "type": "bastion",
        "x": 0,
        "y": 0,
        "owner": null,
        "units": 22
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 1000,
        "y": 0,
        "owner": null,
        "units": 22
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 0,
        "y": 1000,
        "owner": null,
        "units": 9
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 1000,
        "y": 1000,
        "owner": null,
        "units": 9
      },
      {
        "id": "top-l",
        "type": "relay",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 12
      },
      {
        "id": "top-r",
        "type": "relay",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 12
      },
      {
        "id": "bridge-l",
        "type": "relay",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-r",
        "type": "relay",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "reserve-l",
        "type": "vault",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 14
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 14
      },
      {
        "id": "north",
        "type": "relay",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 21
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 36
      },
      {
        "id": "molten",
        "type": "vault",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 30
      }
    ],
    "edges": [
      {
        "id": "gate-l-home-l",
        "from": "home-l",
        "to": "gate-l",
        "ticks": 72
      },
      {
        "id": "gate-r-home-r",
        "from": "home-r",
        "to": "gate-r",
        "ticks": 72
      },
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 78
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 78
      },
      {
        "id": "gate-l-top-l",
        "from": "gate-l",
        "to": "top-l",
        "ticks": 90
      },
      {
        "id": "gate-r-top-r",
        "from": "gate-r",
        "to": "top-r",
        "ticks": 90
      },
      {
        "id": "bridge-l-home-l",
        "from": "home-l",
        "to": "bridge-l",
        "ticks": 76
      },
      {
        "id": "bridge-r-home-r",
        "from": "home-r",
        "to": "bridge-r",
        "ticks": 76
      },
      {
        "id": "forge-l-reserve-l",
        "from": "forge-l",
        "to": "reserve-l",
        "ticks": 82
      },
      {
        "id": "forge-r-reserve-r",
        "from": "forge-r",
        "to": "reserve-r",
        "ticks": 82
      },
      {
        "id": "north-top-l",
        "from": "top-l",
        "to": "north",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 43,
          "offset": 0
        }
      },
      {
        "id": "north-top-r",
        "from": "top-r",
        "to": "north",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 43,
          "offset": 0
        }
      },
      {
        "id": "bridge-l-wall",
        "from": "bridge-l",
        "to": "wall",
        "ticks": 80
      },
      {
        "id": "bridge-r-wall",
        "from": "bridge-r",
        "to": "wall",
        "ticks": 80
      },
      {
        "id": "molten-reserve-l",
        "from": "reserve-l",
        "to": "molten",
        "ticks": 84
      },
      {
        "id": "molten-reserve-r",
        "from": "reserve-r",
        "to": "molten",
        "ticks": 84
      },
      {
        "id": "bridge-l-reserve-l",
        "from": "bridge-l",
        "to": "reserve-l",
        "ticks": 80
      },
      {
        "id": "bridge-r-reserve-r",
        "from": "bridge-r",
        "to": "reserve-r",
        "ticks": 80
      },
      {
        "id": "north-wall",
        "from": "north",
        "to": "wall",
        "ticks": 92
      },
      {
        "id": "molten-wall",
        "from": "wall",
        "to": "molten",
        "ticks": 86
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "molten"
      ],
      "scoreGoal": 85,
      "minGarrison": 10
    }
  },
  {
    "id": "foundry-5-b",
    "title": "The Crown Smithy",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 25
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 25
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 0,
        "y": 1000,
        "owner": "teal",
        "units": 14
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 1000,
        "y": 1000,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "relay-l",
        "type": "relay",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "relay-r",
        "type": "relay",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 14
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 14
      },
      {
        "id": "keep-l",
        "type": "bastion",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 22
      },
      {
        "id": "keep-r",
        "type": "bastion",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 22
      },
      {
        "id": "vault-l",
        "type": "vault",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 15
      },
      {
        "id": "vault-r",
        "type": "vault",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 15
      },
      {
        "id": "north",
        "type": "bastion",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 26
      },
      {
        "id": "smithy",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 33
      },
      {
        "id": "south",
        "type": "relay",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 23
      }
    ],
    "edges": [
      {
        "id": "home-l-relay-l",
        "from": "home-l",
        "to": "relay-l",
        "ticks": 70
      },
      {
        "id": "home-r-relay-r",
        "from": "home-r",
        "to": "relay-r",
        "ticks": 70
      },
      {
        "id": "relay-l-root-l",
        "from": "root-l",
        "to": "relay-l",
        "ticks": 70
      },
      {
        "id": "relay-r-root-r",
        "from": "root-r",
        "to": "relay-r",
        "ticks": 70
      },
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 90
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 90
      },
      {
        "id": "root-l-vault-l",
        "from": "root-l",
        "to": "vault-l",
        "ticks": 82
      },
      {
        "id": "root-r-vault-r",
        "from": "root-r",
        "to": "vault-r",
        "ticks": 82
      },
      {
        "id": "keep-l-relay-l",
        "from": "relay-l",
        "to": "keep-l",
        "ticks": 76
      },
      {
        "id": "keep-r-relay-r",
        "from": "relay-r",
        "to": "keep-r",
        "ticks": 76
      },
      {
        "id": "forge-l-north",
        "from": "forge-l",
        "to": "north",
        "ticks": 78
      },
      {
        "id": "forge-r-north",
        "from": "forge-r",
        "to": "north",
        "ticks": 78
      },
      {
        "id": "keep-l-smithy",
        "from": "keep-l",
        "to": "smithy",
        "ticks": 75
      },
      {
        "id": "keep-r-smithy",
        "from": "keep-r",
        "to": "smithy",
        "ticks": 75
      },
      {
        "id": "south-vault-l",
        "from": "vault-l",
        "to": "south",
        "ticks": 84
      },
      {
        "id": "south-vault-r",
        "from": "vault-r",
        "to": "south",
        "ticks": 84
      },
      {
        "id": "keep-l-vault-l",
        "from": "vault-l",
        "to": "keep-l",
        "ticks": 88
      },
      {
        "id": "keep-r-vault-r",
        "from": "vault-r",
        "to": "keep-r",
        "ticks": 88
      },
      {
        "id": "north-smithy",
        "from": "north",
        "to": "smithy",
        "ticks": 90
      },
      {
        "id": "smithy-south",
        "from": "south",
        "to": "smithy",
        "ticks": 90
      }
    ],
    "objective": {
      "kind": "conquest"
    }
  },
  {
    "id": "foundry-6-a",
    "title": "Embers of the Meridian",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 26
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 26
      },
      {
        "id": "reserve-l",
        "type": "vault",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 0,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 1000,
        "y": 1000,
        "owner": null,
        "units": 12
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 17
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 17
      },
      {
        "id": "wall-l",
        "type": "bastion",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 22
      },
      {
        "id": "wall-r",
        "type": "bastion",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 22
      },
      {
        "id": "south-l",
        "type": "relay",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 17
      },
      {
        "id": "south-r",
        "type": "relay",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 17
      },
      {
        "id": "key-a",
        "type": "relay",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 29
      },
      {
        "id": "key-b",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 29
      },
      {
        "id": "key-c",
        "type": "relay",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 29
      }
    ],
    "edges": [
      {
        "id": "home-l-reserve-l",
        "from": "home-l",
        "to": "reserve-l",
        "ticks": 76
      },
      {
        "id": "home-r-reserve-r",
        "from": "home-r",
        "to": "reserve-r",
        "ticks": 76
      },
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 76
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 76
      },
      {
        "id": "home-l-wall-l",
        "from": "home-l",
        "to": "wall-l",
        "ticks": 68
      },
      {
        "id": "home-r-wall-r",
        "from": "home-r",
        "to": "wall-r",
        "ticks": 68
      },
      {
        "id": "north-l-reserve-l",
        "from": "reserve-l",
        "to": "north-l",
        "ticks": 80
      },
      {
        "id": "north-r-reserve-r",
        "from": "reserve-r",
        "to": "north-r",
        "ticks": 80
      },
      {
        "id": "forge-l-south-l",
        "from": "forge-l",
        "to": "south-l",
        "ticks": 80
      },
      {
        "id": "forge-r-south-r",
        "from": "forge-r",
        "to": "south-r",
        "ticks": 80
      },
      {
        "id": "key-a-north-l",
        "from": "north-l",
        "to": "key-a",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 45,
          "offset": 0
        }
      },
      {
        "id": "key-a-north-r",
        "from": "north-r",
        "to": "key-a",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 45,
          "offset": 0
        }
      },
      {
        "id": "key-b-wall-l",
        "from": "wall-l",
        "to": "key-b",
        "ticks": 85
      },
      {
        "id": "key-b-wall-r",
        "from": "wall-r",
        "to": "key-b",
        "ticks": 85
      },
      {
        "id": "key-c-south-l",
        "from": "south-l",
        "to": "key-c",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 45,
          "offset": 120
        }
      },
      {
        "id": "key-c-south-r",
        "from": "south-r",
        "to": "key-c",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 45,
          "offset": 120
        }
      },
      {
        "id": "north-l-wall-l",
        "from": "north-l",
        "to": "wall-l",
        "ticks": 78
      },
      {
        "id": "north-r-wall-r",
        "from": "north-r",
        "to": "wall-r",
        "ticks": 78
      },
      {
        "id": "south-l-wall-l",
        "from": "south-l",
        "to": "wall-l",
        "ticks": 78
      },
      {
        "id": "south-r-wall-r",
        "from": "south-r",
        "to": "wall-r",
        "ticks": 78
      },
      {
        "id": "key-a-key-b",
        "from": "key-a",
        "to": "key-b",
        "ticks": 88
      },
      {
        "id": "key-b-key-c",
        "from": "key-b",
        "to": "key-c",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "key-a",
        "key-b",
        "key-c"
      ],
      "scoreGoal": 80,
      "periodTicks": 20
    }
  },
  {
    "id": "foundry-6-b",
    "title": "The Final Charge",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "vault-l",
        "type": "vault",
        "x": 0,
        "y": 1000,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "vault-r",
        "type": "vault",
        "x": 1000,
        "y": 1000,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 14
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-l",
        "type": "relay",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-r",
        "type": "relay",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "keep-l",
        "type": "bastion",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 22
      },
      {
        "id": "keep-r",
        "type": "bastion",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 22
      },
      {
        "id": "heat",
        "type": "relay",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 23
      },
      {
        "id": "charge",
        "type": "vault",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 33
      },
      {
        "id": "shield",
        "type": "bastion",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 35
      }
    ],
    "edges": [
      {
        "id": "home-l-vault-l",
        "from": "home-l",
        "to": "vault-l",
        "ticks": 72
      },
      {
        "id": "home-r-vault-r",
        "from": "home-r",
        "to": "vault-r",
        "ticks": 72
      },
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 72
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 72
      },
      {
        "id": "bridge-l-home-l",
        "from": "home-l",
        "to": "bridge-l",
        "ticks": 83
      },
      {
        "id": "bridge-r-home-r",
        "from": "home-r",
        "to": "bridge-r",
        "ticks": 83
      },
      {
        "id": "forge-l-north-l",
        "from": "forge-l",
        "to": "north-l",
        "ticks": 84
      },
      {
        "id": "forge-r-north-r",
        "from": "forge-r",
        "to": "north-r",
        "ticks": 84
      },
      {
        "id": "keep-l-vault-l",
        "from": "vault-l",
        "to": "keep-l",
        "ticks": 84
      },
      {
        "id": "keep-r-vault-r",
        "from": "vault-r",
        "to": "keep-r",
        "ticks": 84
      },
      {
        "id": "heat-north-l",
        "from": "north-l",
        "to": "heat",
        "ticks": 85,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 42,
          "offset": 0
        }
      },
      {
        "id": "heat-north-r",
        "from": "north-r",
        "to": "heat",
        "ticks": 85,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "fastTicks": 42,
          "offset": 0
        }
      },
      {
        "id": "bridge-l-charge",
        "from": "bridge-l",
        "to": "charge",
        "ticks": 82
      },
      {
        "id": "bridge-r-charge",
        "from": "bridge-r",
        "to": "charge",
        "ticks": 82
      },
      {
        "id": "keep-l-shield",
        "from": "keep-l",
        "to": "shield",
        "ticks": 85
      },
      {
        "id": "keep-r-shield",
        "from": "keep-r",
        "to": "shield",
        "ticks": 85
      },
      {
        "id": "bridge-l-north-l",
        "from": "north-l",
        "to": "bridge-l",
        "ticks": 74
      },
      {
        "id": "bridge-r-north-r",
        "from": "north-r",
        "to": "bridge-r",
        "ticks": 74
      },
      {
        "id": "bridge-l-keep-l",
        "from": "bridge-l",
        "to": "keep-l",
        "ticks": 74
      },
      {
        "id": "bridge-r-keep-r",
        "from": "bridge-r",
        "to": "keep-r",
        "ticks": 74
      },
      {
        "id": "charge-heat",
        "from": "heat",
        "to": "charge",
        "ticks": 85
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "charge"
      ],
      "scoreGoal": 85,
      "minGarrison": 10
    }
  },
  {
    "id": "foundry-6-c",
    "title": "The Forge Unbound",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 25
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 25
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 0,
        "y": 1000,
        "owner": "teal",
        "units": 14
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 1000,
        "y": 1000,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "north-l",
        "type": "bastion",
        "x": 250,
        "y": 0,
        "owner": null,
        "units": 25
      },
      {
        "id": "north-r",
        "type": "bastion",
        "x": 750,
        "y": 0,
        "owner": null,
        "units": 25
      },
      {
        "id": "reserve-l",
        "type": "vault",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 18
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 18
      },
      {
        "id": "south-l",
        "type": "relay",
        "x": 250,
        "y": 1000,
        "owner": null,
        "units": 16
      },
      {
        "id": "south-r",
        "type": "relay",
        "x": 750,
        "y": 1000,
        "owner": null,
        "units": 16
      },
      {
        "id": "crown-n",
        "type": "bastion",
        "x": 500,
        "y": 0,
        "owner": null,
        "units": 36
      },
      {
        "id": "crown-mid",
        "type": "vault",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 32
      },
      {
        "id": "crown-s",
        "type": "bastion",
        "x": 500,
        "y": 1000,
        "owner": null,
        "units": 36
      }
    ],
    "edges": [
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 80
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 80
      },
      {
        "id": "forge-l-root-l",
        "from": "root-l",
        "to": "forge-l",
        "ticks": 80
      },
      {
        "id": "forge-r-root-r",
        "from": "root-r",
        "to": "forge-r",
        "ticks": 80
      },
      {
        "id": "home-l-north-l",
        "from": "home-l",
        "to": "north-l",
        "ticks": 83
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 83
      },
      {
        "id": "root-l-south-l",
        "from": "root-l",
        "to": "south-l",
        "ticks": 90
      },
      {
        "id": "root-r-south-r",
        "from": "root-r",
        "to": "south-r",
        "ticks": 90
      },
      {
        "id": "forge-l-reserve-l",
        "from": "forge-l",
        "to": "reserve-l",
        "ticks": 90
      },
      {
        "id": "forge-r-reserve-r",
        "from": "forge-r",
        "to": "reserve-r",
        "ticks": 90
      },
      {
        "id": "crown-n-north-l",
        "from": "north-l",
        "to": "crown-n",
        "ticks": 84
      },
      {
        "id": "crown-n-north-r",
        "from": "north-r",
        "to": "crown-n",
        "ticks": 84
      },
      {
        "id": "crown-mid-reserve-l",
        "from": "reserve-l",
        "to": "crown-mid",
        "ticks": 75
      },
      {
        "id": "crown-mid-reserve-r",
        "from": "reserve-r",
        "to": "crown-mid",
        "ticks": 75
      },
      {
        "id": "crown-s-south-l",
        "from": "south-l",
        "to": "crown-s",
        "ticks": 84
      },
      {
        "id": "crown-s-south-r",
        "from": "south-r",
        "to": "crown-s",
        "ticks": 84
      },
      {
        "id": "north-l-reserve-l",
        "from": "north-l",
        "to": "reserve-l",
        "ticks": 86
      },
      {
        "id": "north-r-reserve-r",
        "from": "north-r",
        "to": "reserve-r",
        "ticks": 86
      },
      {
        "id": "reserve-l-south-l",
        "from": "south-l",
        "to": "reserve-l",
        "ticks": 86
      },
      {
        "id": "reserve-r-south-r",
        "from": "south-r",
        "to": "reserve-r",
        "ticks": 86
      },
      {
        "id": "crown-mid-crown-s",
        "from": "crown-s",
        "to": "crown-mid",
        "ticks": 90
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "crown-n",
        "crown-s"
      ],
      "ticks": 650
    }
  },
  {
    "id": "null-proto-ring",
    "title": "The Broken Orbit",
    "player": "teal",
    "factions": [
      "teal",
      "copper",
      "violet"
    ],
    "nodes": [
      {
        "id": "home-0",
        "type": "core",
        "x": 500,
        "y": 40,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "forge-0",
        "type": "forge",
        "x": 270,
        "y": 175,
        "owner": null,
        "units": 9
      },
      {
        "id": "keep-0",
        "type": "bastion",
        "x": 730,
        "y": 175,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-0",
        "type": "relay",
        "x": 500,
        "y": 325,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "mark-0",
        "type": "relay",
        "x": 855,
        "y": 420,
        "owner": null,
        "units": 18
      },
      {
        "id": "home-1",
        "type": "core",
        "x": 898,
        "y": 730,
        "owner": "copper",
        "units": 29
      },
      {
        "id": "forge-1",
        "type": "forge",
        "x": 896,
        "y": 463,
        "owner": null,
        "units": 9
      },
      {
        "id": "keep-1",
        "type": "bastion",
        "x": 666,
        "y": 862,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-1",
        "type": "relay",
        "x": 652,
        "y": 588,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "mark-1",
        "type": "relay",
        "x": 392,
        "y": 847,
        "owner": null,
        "units": 18
      },
      {
        "id": "home-2",
        "type": "core",
        "x": 102,
        "y": 730,
        "owner": "violet",
        "units": 29
      },
      {
        "id": "forge-2",
        "type": "forge",
        "x": 334,
        "y": 862,
        "owner": null,
        "units": 9
      },
      {
        "id": "keep-2",
        "type": "bastion",
        "x": 104,
        "y": 463,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-2",
        "type": "relay",
        "x": 348,
        "y": 588,
        "owner": "violet",
        "units": 12
      },
      {
        "id": "mark-2",
        "type": "relay",
        "x": 253,
        "y": 233,
        "owner": null,
        "units": 18
      }
    ],
    "edges": [
      {
        "id": "forge-0-home-0",
        "from": "home-0",
        "to": "forge-0",
        "ticks": 72
      },
      {
        "id": "home-0-keep-0",
        "from": "home-0",
        "to": "keep-0",
        "ticks": 74
      },
      {
        "id": "bridge-0-home-0",
        "from": "home-0",
        "to": "bridge-0",
        "ticks": 90
      },
      {
        "id": "keep-0-mark-0",
        "from": "keep-0",
        "to": "mark-0",
        "ticks": 85
      },
      {
        "id": "forge-1-mark-0",
        "from": "forge-1",
        "to": "mark-0",
        "ticks": 85
      },
      {
        "id": "bridge-0-mark-2",
        "from": "bridge-0",
        "to": "mark-2",
        "ticks": 92
      },
      {
        "id": "forge-1-home-1",
        "from": "home-1",
        "to": "forge-1",
        "ticks": 72
      },
      {
        "id": "home-1-keep-1",
        "from": "home-1",
        "to": "keep-1",
        "ticks": 74
      },
      {
        "id": "bridge-1-home-1",
        "from": "home-1",
        "to": "bridge-1",
        "ticks": 90
      },
      {
        "id": "keep-1-mark-1",
        "from": "keep-1",
        "to": "mark-1",
        "ticks": 85
      },
      {
        "id": "forge-2-mark-1",
        "from": "forge-2",
        "to": "mark-1",
        "ticks": 85
      },
      {
        "id": "bridge-1-mark-0",
        "from": "bridge-1",
        "to": "mark-0",
        "ticks": 92
      },
      {
        "id": "forge-2-home-2",
        "from": "home-2",
        "to": "forge-2",
        "ticks": 72
      },
      {
        "id": "home-2-keep-2",
        "from": "home-2",
        "to": "keep-2",
        "ticks": 74
      },
      {
        "id": "bridge-2-home-2",
        "from": "home-2",
        "to": "bridge-2",
        "ticks": 90
      },
      {
        "id": "keep-2-mark-2",
        "from": "keep-2",
        "to": "mark-2",
        "ticks": 85
      },
      {
        "id": "forge-0-mark-2",
        "from": "forge-0",
        "to": "mark-2",
        "ticks": 85
      },
      {
        "id": "bridge-2-mark-1",
        "from": "bridge-2",
        "to": "mark-1",
        "ticks": 92
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "mark-0",
        "mark-1",
        "mark-2"
      ],
      "scoreGoal": 100,
      "periodTicks": 20
    }
  },
  {
    "id": "null-proto-quota",
    "title": "The Two Silent Wells",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 35,
        "y": 500,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 965,
        "y": 500,
        "owner": "copper",
        "units": 29
      },
      {
        "id": "pool-l",
        "type": "vault",
        "x": 70,
        "y": 900,
        "owner": "teal",
        "units": 7
      },
      {
        "id": "pool-r",
        "type": "vault",
        "x": 930,
        "y": 900,
        "owner": "copper",
        "units": 7
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 160,
        "y": 100,
        "owner": null,
        "units": 10
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 840,
        "y": 100,
        "owner": null,
        "units": 10
      },
      {
        "id": "route-l",
        "type": "relay",
        "x": 300,
        "y": 210,
        "owner": null,
        "units": 12
      },
      {
        "id": "route-r",
        "type": "relay",
        "x": 700,
        "y": 210,
        "owner": null,
        "units": 12
      },
      {
        "id": "wall-l",
        "type": "bastion",
        "x": 320,
        "y": 730,
        "owner": null,
        "units": 18
      },
      {
        "id": "wall-r",
        "type": "bastion",
        "x": 680,
        "y": 730,
        "owner": null,
        "units": 18
      },
      {
        "id": "pivot-l",
        "type": "relay",
        "x": 250,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "pivot-r",
        "type": "relay",
        "x": 750,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "well-north",
        "type": "vault",
        "x": 500,
        "y": 90,
        "owner": null,
        "units": 33
      },
      {
        "id": "well-south",
        "type": "vault",
        "x": 500,
        "y": 910,
        "owner": null,
        "units": 33
      },
      {
        "id": "junction",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 30
      }
    ],
    "edges": [
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 80
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 80
      },
      {
        "id": "home-l-pool-l",
        "from": "home-l",
        "to": "pool-l",
        "ticks": 84
      },
      {
        "id": "home-r-pool-r",
        "from": "home-r",
        "to": "pool-r",
        "ticks": 84
      },
      {
        "id": "home-l-pivot-l",
        "from": "home-l",
        "to": "pivot-l",
        "ticks": 72
      },
      {
        "id": "home-r-pivot-r",
        "from": "home-r",
        "to": "pivot-r",
        "ticks": 72
      },
      {
        "id": "forge-l-route-l",
        "from": "forge-l",
        "to": "route-l",
        "ticks": 75
      },
      {
        "id": "forge-r-route-r",
        "from": "forge-r",
        "to": "route-r",
        "ticks": 75
      },
      {
        "id": "route-l-well-north",
        "from": "route-l",
        "to": "well-north",
        "ticks": 104,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 44
        }
      },
      {
        "id": "route-r-well-north",
        "from": "route-r",
        "to": "well-north",
        "ticks": 104,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 44
        }
      },
      {
        "id": "pool-l-wall-l",
        "from": "pool-l",
        "to": "wall-l",
        "ticks": 70
      },
      {
        "id": "pool-r-wall-r",
        "from": "pool-r",
        "to": "wall-r",
        "ticks": 70
      },
      {
        "id": "wall-l-well-south",
        "from": "wall-l",
        "to": "well-south",
        "ticks": 84
      },
      {
        "id": "wall-r-well-south",
        "from": "wall-r",
        "to": "well-south",
        "ticks": 84
      },
      {
        "id": "junction-pivot-l",
        "from": "pivot-l",
        "to": "junction",
        "ticks": 86
      },
      {
        "id": "junction-pivot-r",
        "from": "pivot-r",
        "to": "junction",
        "ticks": 86
      },
      {
        "id": "pivot-l-route-l",
        "from": "route-l",
        "to": "pivot-l",
        "ticks": 77
      },
      {
        "id": "pivot-r-route-r",
        "from": "route-r",
        "to": "pivot-r",
        "ticks": 77
      },
      {
        "id": "pivot-l-wall-l",
        "from": "wall-l",
        "to": "pivot-l",
        "ticks": 87
      },
      {
        "id": "pivot-r-wall-r",
        "from": "wall-r",
        "to": "pivot-r",
        "ticks": 87
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "well-north",
        "well-south"
      ],
      "scoreGoal": 85,
      "minGarrison": 10,
      "siteGoals": {
        "well-north": 42,
        "well-south": 43
      }
    }
  },
  {
    "id": "null-proto-hold",
    "title": "The Severed Meridian",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 30,
        "y": 470,
        "owner": "teal",
        "units": 25
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 970,
        "y": 470,
        "owner": "copper",
        "units": 25
      },
      {
        "id": "spare-l",
        "type": "core",
        "x": 200,
        "y": 920,
        "owner": "teal",
        "units": 5
      },
      {
        "id": "spare-r",
        "type": "core",
        "x": 800,
        "y": 920,
        "owner": "copper",
        "units": 5
      },
      {
        "id": "upper-l",
        "type": "forge",
        "x": 190,
        "y": 60,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "upper-r",
        "type": "forge",
        "x": 810,
        "y": 60,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "cut-l",
        "type": "relay",
        "x": 170,
        "y": 450,
        "owner": null,
        "units": 12
      },
      {
        "id": "cut-r",
        "type": "relay",
        "x": 830,
        "y": 450,
        "owner": null,
        "units": 12
      },
      {
        "id": "ridge-l",
        "type": "bastion",
        "x": 355,
        "y": 100,
        "owner": null,
        "units": 19
      },
      {
        "id": "ridge-r",
        "type": "bastion",
        "x": 645,
        "y": 100,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "bank-l",
        "type": "vault",
        "x": 350,
        "y": 840,
        "owner": null,
        "units": 16
      },
      {
        "id": "bank-r",
        "type": "vault",
        "x": 650,
        "y": 840,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "anchor",
        "type": "bastion",
        "x": 500,
        "y": 80,
        "owner": null,
        "units": 39
      },
      {
        "id": "hinge",
        "type": "relay",
        "x": 500,
        "y": 470,
        "owner": null,
        "units": 27
      },
      {
        "id": "mirror",
        "type": "vault",
        "x": 500,
        "y": 875,
        "owner": null,
        "units": 37
      }
    ],
    "edges": [
      {
        "id": "cut-l-home-l",
        "from": "home-l",
        "to": "cut-l",
        "ticks": 74
      },
      {
        "id": "cut-r-home-r",
        "from": "home-r",
        "to": "cut-r",
        "ticks": 74
      },
      {
        "id": "home-l-spare-l",
        "from": "home-l",
        "to": "spare-l",
        "ticks": 92
      },
      {
        "id": "home-r-spare-r",
        "from": "home-r",
        "to": "spare-r",
        "ticks": 92
      },
      {
        "id": "cut-l-upper-l",
        "from": "cut-l",
        "to": "upper-l",
        "ticks": 85
      },
      {
        "id": "cut-r-upper-r",
        "from": "cut-r",
        "to": "upper-r",
        "ticks": 85
      },
      {
        "id": "ridge-l-upper-l",
        "from": "upper-l",
        "to": "ridge-l",
        "ticks": 75
      },
      {
        "id": "ridge-r-upper-r",
        "from": "upper-r",
        "to": "ridge-r",
        "ticks": 75
      },
      {
        "id": "anchor-ridge-l",
        "from": "ridge-l",
        "to": "anchor",
        "ticks": 77
      },
      {
        "id": "anchor-ridge-r",
        "from": "ridge-r",
        "to": "anchor",
        "ticks": 77
      },
      {
        "id": "cut-l-hinge",
        "from": "cut-l",
        "to": "hinge",
        "ticks": 91
      },
      {
        "id": "cut-r-hinge",
        "from": "cut-r",
        "to": "hinge",
        "ticks": 91
      },
      {
        "id": "bank-l-spare-l",
        "from": "spare-l",
        "to": "bank-l",
        "ticks": 80
      },
      {
        "id": "bank-r-spare-r",
        "from": "spare-r",
        "to": "bank-r",
        "ticks": 80
      },
      {
        "id": "bank-l-mirror",
        "from": "bank-l",
        "to": "mirror",
        "ticks": 86
      },
      {
        "id": "bank-r-mirror",
        "from": "bank-r",
        "to": "mirror",
        "ticks": 86
      },
      {
        "id": "bank-l-hinge",
        "from": "bank-l",
        "to": "hinge",
        "ticks": 92
      },
      {
        "id": "bank-r-hinge",
        "from": "bank-r",
        "to": "hinge",
        "ticks": 92
      },
      {
        "id": "anchor-hinge",
        "from": "anchor",
        "to": "hinge",
        "ticks": 100
      },
      {
        "id": "hinge-mirror",
        "from": "hinge",
        "to": "mirror",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "anchor",
        "mirror"
      ],
      "ticks": 700
    }
  },
  {
    "id": "null-2-a",
    "title": "The Dead Relays",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 30,
        "y": 500,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "north-l",
        "type": "forge",
        "x": 100,
        "y": 40,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "north-r",
        "type": "forge",
        "x": 900,
        "y": 40,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "ruin-l",
        "type": "relay",
        "x": 330,
        "y": 80,
        "owner": "teal",
        "units": 14
      },
      {
        "id": "ruin-r",
        "type": "relay",
        "x": 670,
        "y": 80,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "cut-l",
        "type": "relay",
        "x": 235,
        "y": 480,
        "owner": null,
        "units": 13
      },
      {
        "id": "cut-r",
        "type": "relay",
        "x": 765,
        "y": 480,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "south-l",
        "type": "vault",
        "x": 145,
        "y": 930,
        "owner": null,
        "units": 14
      },
      {
        "id": "south-r",
        "type": "vault",
        "x": 855,
        "y": 930,
        "owner": null,
        "units": 14
      },
      {
        "id": "bank-l",
        "type": "bastion",
        "x": 345,
        "y": 840,
        "owner": null,
        "units": 18
      },
      {
        "id": "bank-r",
        "type": "bastion",
        "x": 655,
        "y": 840,
        "owner": null,
        "units": 18
      },
      {
        "id": "gate",
        "type": "relay",
        "x": 500,
        "y": 520,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "star",
        "type": "bastion",
        "x": 500,
        "y": 80,
        "owner": null,
        "units": 26
      },
      {
        "id": "reserve",
        "type": "forge",
        "x": 500,
        "y": 880,
        "owner": null,
        "units": 19
      }
    ],
    "edges": [
      {
        "id": "home-l-north-l",
        "from": "home-l",
        "to": "north-l",
        "ticks": 72
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 72
      },
      {
        "id": "home-l-south-l",
        "from": "home-l",
        "to": "south-l",
        "ticks": 80
      },
      {
        "id": "home-r-south-r",
        "from": "home-r",
        "to": "south-r",
        "ticks": 80
      },
      {
        "id": "cut-l-home-l",
        "from": "home-l",
        "to": "cut-l",
        "ticks": 78
      },
      {
        "id": "cut-r-home-r",
        "from": "home-r",
        "to": "cut-r",
        "ticks": 78
      },
      {
        "id": "cut-l-north-l",
        "from": "north-l",
        "to": "cut-l",
        "ticks": 74
      },
      {
        "id": "cut-r-north-r",
        "from": "north-r",
        "to": "cut-r",
        "ticks": 74
      },
      {
        "id": "cut-l-ruin-l",
        "from": "cut-l",
        "to": "ruin-l",
        "ticks": 82
      },
      {
        "id": "cut-r-ruin-r",
        "from": "cut-r",
        "to": "ruin-r",
        "ticks": 82
      },
      {
        "id": "bank-l-south-l",
        "from": "south-l",
        "to": "bank-l",
        "ticks": 76
      },
      {
        "id": "bank-r-south-r",
        "from": "south-r",
        "to": "bank-r",
        "ticks": 76
      },
      {
        "id": "bank-l-cut-l",
        "from": "bank-l",
        "to": "cut-l",
        "ticks": 82
      },
      {
        "id": "bank-r-cut-r",
        "from": "bank-r",
        "to": "cut-r",
        "ticks": 82
      },
      {
        "id": "ruin-l-star",
        "from": "ruin-l",
        "to": "star",
        "ticks": 83
      },
      {
        "id": "ruin-r-star",
        "from": "ruin-r",
        "to": "star",
        "ticks": 83
      },
      {
        "id": "cut-l-gate",
        "from": "cut-l",
        "to": "gate",
        "ticks": 88
      },
      {
        "id": "cut-r-gate",
        "from": "cut-r",
        "to": "gate",
        "ticks": 88
      },
      {
        "id": "bank-l-reserve",
        "from": "bank-l",
        "to": "reserve",
        "ticks": 88
      },
      {
        "id": "bank-r-reserve",
        "from": "bank-r",
        "to": "reserve",
        "ticks": 88
      },
      {
        "id": "gate-star",
        "from": "star",
        "to": "gate",
        "ticks": 93
      },
      {
        "id": "gate-reserve",
        "from": "reserve",
        "to": "gate",
        "ticks": 89
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "ruin-l",
        "ruin-r",
        "gate"
      ],
      "scoreGoal": 100,
      "periodTicks": 20
    }
  },
  {
    "id": "null-2-b",
    "title": "The Torn Reservoir",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 25,
        "y": 490,
        "owner": "teal",
        "units": 31
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 975,
        "y": 490,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 160,
        "y": 40,
        "owner": null,
        "units": 11
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 840,
        "y": 40,
        "owner": null,
        "units": 11
      },
      {
        "id": "reserve-l",
        "type": "vault",
        "x": 350,
        "y": 80,
        "owner": "teal",
        "units": 14
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 650,
        "y": 80,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "cut-l",
        "type": "bastion",
        "x": 200,
        "y": 510,
        "owner": null,
        "units": 16
      },
      {
        "id": "cut-r",
        "type": "bastion",
        "x": 800,
        "y": 510,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "south-l",
        "type": "core",
        "x": 170,
        "y": 940,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "south-r",
        "type": "core",
        "x": 830,
        "y": 940,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "bank-l",
        "type": "relay",
        "x": 350,
        "y": 835,
        "owner": null,
        "units": 10
      },
      {
        "id": "bank-r",
        "type": "relay",
        "x": 650,
        "y": 835,
        "owner": null,
        "units": 10
      },
      {
        "id": "pass",
        "type": "relay",
        "x": 500,
        "y": 480,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "northwall",
        "type": "bastion",
        "x": 500,
        "y": 95,
        "owner": null,
        "units": 32
      },
      {
        "id": "lower",
        "type": "vault",
        "x": 500,
        "y": 850,
        "owner": null,
        "units": 26
      }
    ],
    "edges": [
      {
        "id": "home-l-north-l",
        "from": "home-l",
        "to": "north-l",
        "ticks": 76
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 76
      },
      {
        "id": "cut-l-home-l",
        "from": "home-l",
        "to": "cut-l",
        "ticks": 79
      },
      {
        "id": "cut-r-home-r",
        "from": "home-r",
        "to": "cut-r",
        "ticks": 79
      },
      {
        "id": "home-l-south-l",
        "from": "home-l",
        "to": "south-l",
        "ticks": 80
      },
      {
        "id": "home-r-south-r",
        "from": "home-r",
        "to": "south-r",
        "ticks": 80
      },
      {
        "id": "north-l-reserve-l",
        "from": "north-l",
        "to": "reserve-l",
        "ticks": 84
      },
      {
        "id": "north-r-reserve-r",
        "from": "north-r",
        "to": "reserve-r",
        "ticks": 84
      },
      {
        "id": "cut-l-reserve-l",
        "from": "cut-l",
        "to": "reserve-l",
        "ticks": 92
      },
      {
        "id": "cut-r-reserve-r",
        "from": "cut-r",
        "to": "reserve-r",
        "ticks": 92
      },
      {
        "id": "cut-l-pass",
        "from": "cut-l",
        "to": "pass",
        "ticks": 83
      },
      {
        "id": "cut-r-pass",
        "from": "cut-r",
        "to": "pass",
        "ticks": 83
      },
      {
        "id": "bank-l-south-l",
        "from": "south-l",
        "to": "bank-l",
        "ticks": 77
      },
      {
        "id": "bank-r-south-r",
        "from": "south-r",
        "to": "bank-r",
        "ticks": 77
      },
      {
        "id": "bank-l-lower",
        "from": "bank-l",
        "to": "lower",
        "ticks": 96,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 43
        }
      },
      {
        "id": "bank-r-lower",
        "from": "bank-r",
        "to": "lower",
        "ticks": 96,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 43
        }
      },
      {
        "id": "northwall-reserve-l",
        "from": "reserve-l",
        "to": "northwall",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "northwall-reserve-r",
        "from": "reserve-r",
        "to": "northwall",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "bank-l-cut-l",
        "from": "cut-l",
        "to": "bank-l",
        "ticks": 84
      },
      {
        "id": "bank-r-cut-r",
        "from": "cut-r",
        "to": "bank-r",
        "ticks": 84
      },
      {
        "id": "northwall-pass",
        "from": "northwall",
        "to": "pass",
        "ticks": 88
      },
      {
        "id": "lower-pass",
        "from": "pass",
        "to": "lower",
        "ticks": 98
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "reserve-l",
        "reserve-r"
      ],
      "scoreGoal": 84,
      "minGarrison": 10,
      "siteGoals": {
        "reserve-l": 42,
        "reserve-r": 42
      }
    }
  },
  {
    "id": "null-3-a",
    "title": "The Parallax Lens",
    "player": "teal",
    "factions": [
      "teal",
      "copper",
      "violet"
    ],
    "nodes": [
      {
        "id": "home-0",
        "type": "core",
        "x": 500,
        "y": 30,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "forge-0",
        "type": "forge",
        "x": 250,
        "y": 165,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "gate-0",
        "type": "bastion",
        "x": 750,
        "y": 165,
        "owner": null,
        "units": 14
      },
      {
        "id": "lens-0",
        "type": "relay",
        "x": 500,
        "y": 330,
        "owner": null,
        "units": 12
      },
      {
        "id": "home-1",
        "type": "core",
        "x": 907,
        "y": 735,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "forge-1",
        "type": "forge",
        "x": 915,
        "y": 451,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "gate-1",
        "type": "bastion",
        "x": 665,
        "y": 884,
        "owner": null,
        "units": 14
      },
      {
        "id": "lens-1",
        "type": "relay",
        "x": 647,
        "y": 585,
        "owner": null,
        "units": 12
      },
      {
        "id": "home-2",
        "type": "core",
        "x": 93,
        "y": 735,
        "owner": "violet",
        "units": 30
      },
      {
        "id": "forge-2",
        "type": "forge",
        "x": 335,
        "y": 884,
        "owner": "violet",
        "units": 8
      },
      {
        "id": "gate-2",
        "type": "bastion",
        "x": 85,
        "y": 451,
        "owner": null,
        "units": 14
      },
      {
        "id": "lens-2",
        "type": "relay",
        "x": 353,
        "y": 585,
        "owner": null,
        "units": 12
      },
      {
        "id": "parallax",
        "type": "vault",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 40
      }
    ],
    "edges": [
      {
        "id": "forge-0-home-0",
        "from": "home-0",
        "to": "forge-0",
        "ticks": 71
      },
      {
        "id": "gate-0-home-0",
        "from": "home-0",
        "to": "gate-0",
        "ticks": 79
      },
      {
        "id": "forge-0-lens-0",
        "from": "forge-0",
        "to": "lens-0",
        "ticks": 75
      },
      {
        "id": "gate-0-lens-0",
        "from": "gate-0",
        "to": "lens-0",
        "ticks": 80
      },
      {
        "id": "forge-1-gate-0",
        "from": "gate-0",
        "to": "forge-1",
        "ticks": 100
      },
      {
        "id": "lens-0-parallax",
        "from": "lens-0",
        "to": "parallax",
        "ticks": 88
      },
      {
        "id": "forge-1-home-1",
        "from": "home-1",
        "to": "forge-1",
        "ticks": 71
      },
      {
        "id": "gate-1-home-1",
        "from": "home-1",
        "to": "gate-1",
        "ticks": 79
      },
      {
        "id": "forge-1-lens-1",
        "from": "forge-1",
        "to": "lens-1",
        "ticks": 75
      },
      {
        "id": "gate-1-lens-1",
        "from": "gate-1",
        "to": "lens-1",
        "ticks": 80
      },
      {
        "id": "forge-2-gate-1",
        "from": "gate-1",
        "to": "forge-2",
        "ticks": 100
      },
      {
        "id": "lens-1-parallax",
        "from": "lens-1",
        "to": "parallax",
        "ticks": 88
      },
      {
        "id": "forge-2-home-2",
        "from": "home-2",
        "to": "forge-2",
        "ticks": 71
      },
      {
        "id": "gate-2-home-2",
        "from": "home-2",
        "to": "gate-2",
        "ticks": 79
      },
      {
        "id": "forge-2-lens-2",
        "from": "forge-2",
        "to": "lens-2",
        "ticks": 75
      },
      {
        "id": "gate-2-lens-2",
        "from": "gate-2",
        "to": "lens-2",
        "ticks": 80
      },
      {
        "id": "forge-0-gate-2",
        "from": "gate-2",
        "to": "forge-0",
        "ticks": 100
      },
      {
        "id": "lens-2-parallax",
        "from": "lens-2",
        "to": "parallax",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "parallax"
      ],
      "ticks": 700
    }
  },
  {
    "id": "null-3-b",
    "title": "The Null Chasm",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 0,
        "y": 500,
        "owner": "teal",
        "units": 33
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 33
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 135,
        "y": 920,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 865,
        "y": 920,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "roof-l",
        "type": "forge",
        "x": 145,
        "y": 55,
        "owner": null,
        "units": 14
      },
      {
        "id": "roof-r",
        "type": "forge",
        "x": 855,
        "y": 55,
        "owner": null,
        "units": 14
      },
      {
        "id": "arch-l",
        "type": "relay",
        "x": 335,
        "y": 100,
        "owner": null,
        "units": 14
      },
      {
        "id": "arch-r",
        "type": "relay",
        "x": 665,
        "y": 100,
        "owner": null,
        "units": 14
      },
      {
        "id": "mid-l",
        "type": "bastion",
        "x": 260,
        "y": 470,
        "owner": null,
        "units": 20
      },
      {
        "id": "mid-r",
        "type": "bastion",
        "x": 740,
        "y": 470,
        "owner": null,
        "units": 20
      },
      {
        "id": "foot-l",
        "type": "vault",
        "x": 350,
        "y": 840,
        "owner": null,
        "units": 17
      },
      {
        "id": "foot-r",
        "type": "vault",
        "x": 650,
        "y": 840,
        "owner": null,
        "units": 17
      },
      {
        "id": "upper",
        "type": "relay",
        "x": 500,
        "y": 110,
        "owner": null,
        "units": 28
      },
      {
        "id": "barricade",
        "type": "bastion",
        "x": 500,
        "y": 490,
        "owner": null,
        "units": 36
      },
      {
        "id": "lower",
        "type": "bastion",
        "x": 500,
        "y": 910,
        "owner": null,
        "units": 35
      }
    ],
    "edges": [
      {
        "id": "home-l-roof-l",
        "from": "home-l",
        "to": "roof-l",
        "ticks": 86
      },
      {
        "id": "home-r-roof-r",
        "from": "home-r",
        "to": "roof-r",
        "ticks": 86
      },
      {
        "id": "arch-l-roof-l",
        "from": "roof-l",
        "to": "arch-l",
        "ticks": 82
      },
      {
        "id": "arch-r-roof-r",
        "from": "roof-r",
        "to": "arch-r",
        "ticks": 82
      },
      {
        "id": "home-l-mid-l",
        "from": "home-l",
        "to": "mid-l",
        "ticks": 80
      },
      {
        "id": "home-r-mid-r",
        "from": "home-r",
        "to": "mid-r",
        "ticks": 80
      },
      {
        "id": "home-l-root-l",
        "from": "home-l",
        "to": "root-l",
        "ticks": 89
      },
      {
        "id": "home-r-root-r",
        "from": "home-r",
        "to": "root-r",
        "ticks": 89
      },
      {
        "id": "foot-l-root-l",
        "from": "root-l",
        "to": "foot-l",
        "ticks": 90
      },
      {
        "id": "foot-r-root-r",
        "from": "root-r",
        "to": "foot-r",
        "ticks": 90
      },
      {
        "id": "arch-l-upper",
        "from": "arch-l",
        "to": "upper",
        "ticks": 85
      },
      {
        "id": "arch-r-upper",
        "from": "arch-r",
        "to": "upper",
        "ticks": 85
      },
      {
        "id": "barricade-mid-l",
        "from": "mid-l",
        "to": "barricade",
        "ticks": 84
      },
      {
        "id": "barricade-mid-r",
        "from": "mid-r",
        "to": "barricade",
        "ticks": 84
      },
      {
        "id": "foot-l-lower",
        "from": "foot-l",
        "to": "lower",
        "ticks": 84
      },
      {
        "id": "foot-r-lower",
        "from": "foot-r",
        "to": "lower",
        "ticks": 84
      },
      {
        "id": "foot-l-mid-l",
        "from": "mid-l",
        "to": "foot-l",
        "ticks": 84
      },
      {
        "id": "foot-r-mid-r",
        "from": "mid-r",
        "to": "foot-r",
        "ticks": 84
      },
      {
        "id": "arch-l-mid-l",
        "from": "mid-l",
        "to": "arch-l",
        "ticks": 84
      },
      {
        "id": "arch-r-mid-r",
        "from": "mid-r",
        "to": "arch-r",
        "ticks": 84
      },
      {
        "id": "barricade-upper",
        "from": "upper",
        "to": "barricade",
        "ticks": 91
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "upper",
        "lower"
      ],
      "ticks": 700
    }
  },
  {
    "id": "null-4-a",
    "title": "The Cold Current",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 40,
        "y": 500,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 960,
        "y": 500,
        "owner": "copper",
        "units": 29
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 130,
        "y": 40,
        "owner": null,
        "units": 10
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 870,
        "y": 40,
        "owner": null,
        "units": 10
      },
      {
        "id": "south-l",
        "type": "relay",
        "x": 150,
        "y": 925,
        "owner": null,
        "units": 10
      },
      {
        "id": "south-r",
        "type": "relay",
        "x": 850,
        "y": 925,
        "owner": null,
        "units": 10
      },
      {
        "id": "bank-l",
        "type": "vault",
        "x": 340,
        "y": 520,
        "owner": null,
        "units": 17
      },
      {
        "id": "bank-r",
        "type": "vault",
        "x": 660,
        "y": 520,
        "owner": null,
        "units": 17
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 330,
        "y": 40,
        "owner": null,
        "units": 12
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 670,
        "y": 40,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "wall-l",
        "type": "bastion",
        "x": 345,
        "y": 900,
        "owner": null,
        "units": 16
      },
      {
        "id": "wall-r",
        "type": "bastion",
        "x": 655,
        "y": 900,
        "owner": null,
        "units": 16
      },
      {
        "id": "polar",
        "type": "relay",
        "x": 500,
        "y": 40,
        "owner": null,
        "units": 29
      },
      {
        "id": "equator",
        "type": "relay",
        "x": 500,
        "y": 520,
        "owner": null,
        "units": 32
      },
      {
        "id": "wake",
        "type": "bastion",
        "x": 500,
        "y": 910,
        "owner": null,
        "units": 33
      }
    ],
    "edges": [
      {
        "id": "home-l-north-l",
        "from": "home-l",
        "to": "north-l",
        "ticks": 82
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 82
      },
      {
        "id": "home-l-south-l",
        "from": "home-l",
        "to": "south-l",
        "ticks": 82
      },
      {
        "id": "home-r-south-r",
        "from": "home-r",
        "to": "south-r",
        "ticks": 82
      },
      {
        "id": "bank-l-home-l",
        "from": "home-l",
        "to": "bank-l",
        "ticks": 85
      },
      {
        "id": "bank-r-home-r",
        "from": "home-r",
        "to": "bank-r",
        "ticks": 85
      },
      {
        "id": "forge-l-north-l",
        "from": "north-l",
        "to": "forge-l",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "forge-r-north-r",
        "from": "north-r",
        "to": "forge-r",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "south-l-wall-l",
        "from": "south-l",
        "to": "wall-l",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 42
        }
      },
      {
        "id": "south-r-wall-r",
        "from": "south-r",
        "to": "wall-r",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 42
        }
      },
      {
        "id": "forge-l-polar",
        "from": "forge-l",
        "to": "polar",
        "ticks": 90
      },
      {
        "id": "forge-r-polar",
        "from": "forge-r",
        "to": "polar",
        "ticks": 90
      },
      {
        "id": "wake-wall-l",
        "from": "wall-l",
        "to": "wake",
        "ticks": 75
      },
      {
        "id": "wake-wall-r",
        "from": "wall-r",
        "to": "wake",
        "ticks": 75
      },
      {
        "id": "bank-l-equator",
        "from": "bank-l",
        "to": "equator",
        "ticks": 88
      },
      {
        "id": "bank-r-equator",
        "from": "bank-r",
        "to": "equator",
        "ticks": 88
      },
      {
        "id": "bank-l-forge-l",
        "from": "forge-l",
        "to": "bank-l",
        "ticks": 84
      },
      {
        "id": "bank-r-forge-r",
        "from": "forge-r",
        "to": "bank-r",
        "ticks": 84
      },
      {
        "id": "bank-l-wall-l",
        "from": "wall-l",
        "to": "bank-l",
        "ticks": 86
      },
      {
        "id": "bank-r-wall-r",
        "from": "wall-r",
        "to": "bank-r",
        "ticks": 86
      },
      {
        "id": "equator-polar",
        "from": "polar",
        "to": "equator",
        "ticks": 91
      },
      {
        "id": "equator-wake",
        "from": "equator",
        "to": "wake",
        "ticks": 92
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "polar",
        "equator"
      ],
      "scoreGoal": 105,
      "periodTicks": 20
    }
  },
  {
    "id": "null-4-b",
    "title": "The Watch of Ice",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 35,
        "y": 520,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 965,
        "y": 520,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "north-l",
        "type": "bastion",
        "x": 120,
        "y": 55,
        "owner": null,
        "units": 17
      },
      {
        "id": "north-r",
        "type": "bastion",
        "x": 880,
        "y": 55,
        "owner": null,
        "units": 17
      },
      {
        "id": "south-l",
        "type": "forge",
        "x": 140,
        "y": 910,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "south-r",
        "type": "forge",
        "x": 860,
        "y": 910,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "relay-l",
        "type": "relay",
        "x": 315,
        "y": 80,
        "owner": null,
        "units": 14
      },
      {
        "id": "relay-r",
        "type": "relay",
        "x": 685,
        "y": 80,
        "owner": null,
        "units": 14
      },
      {
        "id": "keep-l",
        "type": "bastion",
        "x": 330,
        "y": 520,
        "owner": null,
        "units": 20
      },
      {
        "id": "keep-r",
        "type": "bastion",
        "x": 670,
        "y": 520,
        "owner": null,
        "units": 20
      },
      {
        "id": "staging-l",
        "type": "vault",
        "x": 325,
        "y": 880,
        "owner": null,
        "units": 17
      },
      {
        "id": "staging-r",
        "type": "vault",
        "x": 675,
        "y": 880,
        "owner": null,
        "units": 17
      },
      {
        "id": "coldwell",
        "type": "vault",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 37
      },
      {
        "id": "icewall",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 34
      },
      {
        "id": "siltwell",
        "type": "vault",
        "x": 500,
        "y": 880,
        "owner": null,
        "units": 37
      }
    ],
    "edges": [
      {
        "id": "home-l-north-l",
        "from": "home-l",
        "to": "north-l",
        "ticks": 82
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 82
      },
      {
        "id": "home-l-south-l",
        "from": "home-l",
        "to": "south-l",
        "ticks": 80
      },
      {
        "id": "home-r-south-r",
        "from": "home-r",
        "to": "south-r",
        "ticks": 80
      },
      {
        "id": "home-l-keep-l",
        "from": "home-l",
        "to": "keep-l",
        "ticks": 74
      },
      {
        "id": "home-r-keep-r",
        "from": "home-r",
        "to": "keep-r",
        "ticks": 74
      },
      {
        "id": "north-l-relay-l",
        "from": "north-l",
        "to": "relay-l",
        "ticks": 82
      },
      {
        "id": "north-r-relay-r",
        "from": "north-r",
        "to": "relay-r",
        "ticks": 82
      },
      {
        "id": "coldwell-relay-l",
        "from": "relay-l",
        "to": "coldwell",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "coldwell-relay-r",
        "from": "relay-r",
        "to": "coldwell",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "south-l-staging-l",
        "from": "south-l",
        "to": "staging-l",
        "ticks": 78
      },
      {
        "id": "south-r-staging-r",
        "from": "south-r",
        "to": "staging-r",
        "ticks": 78
      },
      {
        "id": "siltwell-staging-l",
        "from": "staging-l",
        "to": "siltwell",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 42
        }
      },
      {
        "id": "siltwell-staging-r",
        "from": "staging-r",
        "to": "siltwell",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 42
        }
      },
      {
        "id": "icewall-keep-l",
        "from": "keep-l",
        "to": "icewall",
        "ticks": 80
      },
      {
        "id": "icewall-keep-r",
        "from": "keep-r",
        "to": "icewall",
        "ticks": 80
      },
      {
        "id": "keep-l-relay-l",
        "from": "relay-l",
        "to": "keep-l",
        "ticks": 80
      },
      {
        "id": "keep-r-relay-r",
        "from": "relay-r",
        "to": "keep-r",
        "ticks": 80
      },
      {
        "id": "keep-l-staging-l",
        "from": "staging-l",
        "to": "keep-l",
        "ticks": 80
      },
      {
        "id": "keep-r-staging-r",
        "from": "staging-r",
        "to": "keep-r",
        "ticks": 80
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "coldwell",
        "siltwell"
      ],
      "siteGoals": {
        "coldwell": 46,
        "siltwell": 46
      },
      "scoreGoal": 92,
      "minGarrison": 10
    }
  },
  {
    "id": "null-5-a",
    "title": "The Refraction Gate",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 25,
        "y": 470,
        "owner": "teal",
        "units": 28
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 975,
        "y": 470,
        "owner": "copper",
        "units": 28
      },
      {
        "id": "spare-l",
        "type": "core",
        "x": 105,
        "y": 950,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "spare-r",
        "type": "core",
        "x": 895,
        "y": 950,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 155,
        "y": 40,
        "owner": null,
        "units": 11
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 845,
        "y": 40,
        "owner": null,
        "units": 11
      },
      {
        "id": "cut-l",
        "type": "relay",
        "x": 225,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "cut-r",
        "type": "relay",
        "x": 775,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "upper-l",
        "type": "bastion",
        "x": 350,
        "y": 120,
        "owner": null,
        "units": 19
      },
      {
        "id": "upper-r",
        "type": "bastion",
        "x": 650,
        "y": 120,
        "owner": null,
        "units": 19
      },
      {
        "id": "lower-l",
        "type": "vault",
        "x": 350,
        "y": 835,
        "owner": null,
        "units": 19
      },
      {
        "id": "lower-r",
        "type": "vault",
        "x": 650,
        "y": 835,
        "owner": null,
        "units": 19
      },
      {
        "id": "lens",
        "type": "relay",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 26
      },
      {
        "id": "rift",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 32
      },
      {
        "id": "wake",
        "type": "relay",
        "x": 500,
        "y": 900,
        "owner": null,
        "units": 28
      }
    ],
    "edges": [
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 75
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 75
      },
      {
        "id": "cut-l-home-l",
        "from": "home-l",
        "to": "cut-l",
        "ticks": 79
      },
      {
        "id": "cut-r-home-r",
        "from": "home-r",
        "to": "cut-r",
        "ticks": 79
      },
      {
        "id": "home-l-spare-l",
        "from": "home-l",
        "to": "spare-l",
        "ticks": 84
      },
      {
        "id": "home-r-spare-r",
        "from": "home-r",
        "to": "spare-r",
        "ticks": 84
      },
      {
        "id": "forge-l-upper-l",
        "from": "forge-l",
        "to": "upper-l",
        "ticks": 75
      },
      {
        "id": "forge-r-upper-r",
        "from": "forge-r",
        "to": "upper-r",
        "ticks": 75
      },
      {
        "id": "lens-upper-l",
        "from": "upper-l",
        "to": "lens",
        "ticks": 83
      },
      {
        "id": "lens-upper-r",
        "from": "upper-r",
        "to": "lens",
        "ticks": 83
      },
      {
        "id": "cut-l-rift",
        "from": "cut-l",
        "to": "rift",
        "ticks": 90
      },
      {
        "id": "cut-r-rift",
        "from": "cut-r",
        "to": "rift",
        "ticks": 90
      },
      {
        "id": "lower-l-spare-l",
        "from": "spare-l",
        "to": "lower-l",
        "ticks": 85
      },
      {
        "id": "lower-r-spare-r",
        "from": "spare-r",
        "to": "lower-r",
        "ticks": 85
      },
      {
        "id": "lower-l-wake",
        "from": "lower-l",
        "to": "wake",
        "ticks": 90
      },
      {
        "id": "lower-r-wake",
        "from": "lower-r",
        "to": "wake",
        "ticks": 90
      },
      {
        "id": "cut-l-upper-l",
        "from": "cut-l",
        "to": "upper-l",
        "ticks": 80
      },
      {
        "id": "cut-r-upper-r",
        "from": "cut-r",
        "to": "upper-r",
        "ticks": 80
      },
      {
        "id": "cut-l-lower-l",
        "from": "cut-l",
        "to": "lower-l",
        "ticks": 80
      },
      {
        "id": "cut-r-lower-r",
        "from": "cut-r",
        "to": "lower-r",
        "ticks": 80
      },
      {
        "id": "lens-rift",
        "from": "lens",
        "to": "rift",
        "ticks": 95
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "lens",
        "wake"
      ],
      "scoreGoal": 100,
      "periodTicks": 20
    }
  },
  {
    "id": "null-5-b",
    "title": "The Hollow Anchor",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 50,
        "y": 470,
        "owner": "teal",
        "units": 28
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 950,
        "y": 470,
        "owner": "copper",
        "units": 28
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 120,
        "y": 45,
        "owner": "teal",
        "units": 7
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 880,
        "y": 45,
        "owner": "copper",
        "units": 7
      },
      {
        "id": "vault-l",
        "type": "vault",
        "x": 145,
        "y": 955,
        "owner": null,
        "units": 14
      },
      {
        "id": "vault-r",
        "type": "vault",
        "x": 855,
        "y": 955,
        "owner": null,
        "units": 14
      },
      {
        "id": "cut-l",
        "type": "relay",
        "x": 250,
        "y": 470,
        "owner": null,
        "units": 12
      },
      {
        "id": "cut-r",
        "type": "relay",
        "x": 750,
        "y": 470,
        "owner": null,
        "units": 12
      },
      {
        "id": "ncap-l",
        "type": "bastion",
        "x": 350,
        "y": 85,
        "owner": null,
        "units": 18
      },
      {
        "id": "ncap-r",
        "type": "bastion",
        "x": 650,
        "y": 85,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "scap-l",
        "type": "relay",
        "x": 350,
        "y": 845,
        "owner": null,
        "units": 12
      },
      {
        "id": "scap-r",
        "type": "relay",
        "x": 650,
        "y": 845,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "anchor",
        "type": "bastion",
        "x": 500,
        "y": 90,
        "owner": null,
        "units": 40
      },
      {
        "id": "bridge",
        "type": "relay",
        "x": 500,
        "y": 490,
        "owner": null,
        "units": 23
      },
      {
        "id": "well",
        "type": "vault",
        "x": 500,
        "y": 880,
        "owner": null,
        "units": 35
      }
    ],
    "edges": [
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 82
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 82
      },
      {
        "id": "home-l-vault-l",
        "from": "home-l",
        "to": "vault-l",
        "ticks": 80
      },
      {
        "id": "home-r-vault-r",
        "from": "home-r",
        "to": "vault-r",
        "ticks": 80
      },
      {
        "id": "cut-l-home-l",
        "from": "home-l",
        "to": "cut-l",
        "ticks": 74
      },
      {
        "id": "cut-r-home-r",
        "from": "home-r",
        "to": "cut-r",
        "ticks": 74
      },
      {
        "id": "forge-l-ncap-l",
        "from": "forge-l",
        "to": "ncap-l",
        "ticks": 85
      },
      {
        "id": "forge-r-ncap-r",
        "from": "forge-r",
        "to": "ncap-r",
        "ticks": 85
      },
      {
        "id": "anchor-ncap-l",
        "from": "ncap-l",
        "to": "anchor",
        "ticks": 85
      },
      {
        "id": "anchor-ncap-r",
        "from": "ncap-r",
        "to": "anchor",
        "ticks": 85
      },
      {
        "id": "bridge-cut-l",
        "from": "cut-l",
        "to": "bridge",
        "ticks": 96
      },
      {
        "id": "bridge-cut-r",
        "from": "cut-r",
        "to": "bridge",
        "ticks": 96
      },
      {
        "id": "scap-l-vault-l",
        "from": "vault-l",
        "to": "scap-l",
        "ticks": 82
      },
      {
        "id": "scap-r-vault-r",
        "from": "vault-r",
        "to": "scap-r",
        "ticks": 82
      },
      {
        "id": "scap-l-well",
        "from": "scap-l",
        "to": "well",
        "ticks": 87
      },
      {
        "id": "scap-r-well",
        "from": "scap-r",
        "to": "well",
        "ticks": 87
      },
      {
        "id": "cut-l-ncap-l",
        "from": "cut-l",
        "to": "ncap-l",
        "ticks": 91
      },
      {
        "id": "cut-r-ncap-r",
        "from": "cut-r",
        "to": "ncap-r",
        "ticks": 91
      },
      {
        "id": "cut-l-scap-l",
        "from": "cut-l",
        "to": "scap-l",
        "ticks": 85
      },
      {
        "id": "cut-r-scap-r",
        "from": "cut-r",
        "to": "scap-r",
        "ticks": 85
      },
      {
        "id": "bridge-well",
        "from": "bridge",
        "to": "well",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "anchor",
        "well"
      ],
      "ticks": 700
    }
  },
  {
    "id": "null-6-a",
    "title": "The Severed Signal",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 25,
        "y": 500,
        "owner": "teal",
        "units": 26
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 975,
        "y": 500,
        "owner": "copper",
        "units": 26
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 170,
        "y": 915,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 830,
        "y": 915,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "upper-l",
        "type": "forge",
        "x": 150,
        "y": 45,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "upper-r",
        "type": "forge",
        "x": 850,
        "y": 45,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "mark-l",
        "type": "relay",
        "x": 350,
        "y": 95,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "mark-r",
        "type": "relay",
        "x": 650,
        "y": 95,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "cut-l",
        "type": "bastion",
        "x": 235,
        "y": 510,
        "owner": null,
        "units": 18
      },
      {
        "id": "cut-r",
        "type": "bastion",
        "x": 765,
        "y": 510,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "lower-l",
        "type": "vault",
        "x": 350,
        "y": 835,
        "owner": null,
        "units": 19
      },
      {
        "id": "lower-r",
        "type": "vault",
        "x": 650,
        "y": 835,
        "owner": null,
        "units": 19
      },
      {
        "id": "hinge",
        "type": "relay",
        "x": 500,
        "y": 520,
        "owner": null,
        "units": 28
      },
      {
        "id": "northwall",
        "type": "bastion",
        "x": 500,
        "y": 90,
        "owner": null,
        "units": 32
      },
      {
        "id": "southmark",
        "type": "relay",
        "x": 500,
        "y": 885,
        "owner": null,
        "units": 26
      }
    ],
    "edges": [
      {
        "id": "home-l-upper-l",
        "from": "home-l",
        "to": "upper-l",
        "ticks": 78
      },
      {
        "id": "home-r-upper-r",
        "from": "home-r",
        "to": "upper-r",
        "ticks": 78
      },
      {
        "id": "home-l-root-l",
        "from": "home-l",
        "to": "root-l",
        "ticks": 86
      },
      {
        "id": "home-r-root-r",
        "from": "home-r",
        "to": "root-r",
        "ticks": 86
      },
      {
        "id": "cut-l-home-l",
        "from": "home-l",
        "to": "cut-l",
        "ticks": 76
      },
      {
        "id": "cut-r-home-r",
        "from": "home-r",
        "to": "cut-r",
        "ticks": 76
      },
      {
        "id": "cut-l-upper-l",
        "from": "upper-l",
        "to": "cut-l",
        "ticks": 86
      },
      {
        "id": "cut-r-upper-r",
        "from": "upper-r",
        "to": "cut-r",
        "ticks": 86
      },
      {
        "id": "cut-l-mark-l",
        "from": "cut-l",
        "to": "mark-l",
        "ticks": 89
      },
      {
        "id": "cut-r-mark-r",
        "from": "cut-r",
        "to": "mark-r",
        "ticks": 89
      },
      {
        "id": "mark-l-northwall",
        "from": "mark-l",
        "to": "northwall",
        "ticks": 82
      },
      {
        "id": "mark-r-northwall",
        "from": "mark-r",
        "to": "northwall",
        "ticks": 82
      },
      {
        "id": "cut-l-hinge",
        "from": "cut-l",
        "to": "hinge",
        "ticks": 90
      },
      {
        "id": "cut-r-hinge",
        "from": "cut-r",
        "to": "hinge",
        "ticks": 90
      },
      {
        "id": "lower-l-root-l",
        "from": "root-l",
        "to": "lower-l",
        "ticks": 79
      },
      {
        "id": "lower-r-root-r",
        "from": "root-r",
        "to": "lower-r",
        "ticks": 79
      },
      {
        "id": "lower-l-southmark",
        "from": "lower-l",
        "to": "southmark",
        "ticks": 82
      },
      {
        "id": "lower-r-southmark",
        "from": "lower-r",
        "to": "southmark",
        "ticks": 82
      },
      {
        "id": "hinge-southmark",
        "from": "hinge",
        "to": "southmark",
        "ticks": 89
      },
      {
        "id": "hinge-northwall",
        "from": "northwall",
        "to": "hinge",
        "ticks": 90
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "mark-l",
        "mark-r",
        "hinge",
        "southmark"
      ],
      "scoreGoal": 130,
      "periodTicks": 20
    }
  },
  {
    "id": "null-6-b",
    "title": "The Hidden Reservoir",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 25,
        "y": 520,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 975,
        "y": 520,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "roof-l",
        "type": "forge",
        "x": 110,
        "y": 50,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "roof-r",
        "type": "forge",
        "x": 890,
        "y": 50,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "foot-l",
        "type": "relay",
        "x": 130,
        "y": 950,
        "owner": null,
        "units": 11
      },
      {
        "id": "foot-r",
        "type": "relay",
        "x": 870,
        "y": 950,
        "owner": null,
        "units": 11
      },
      {
        "id": "gate-l",
        "type": "bastion",
        "x": 320,
        "y": 80,
        "owner": null,
        "units": 20
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 680,
        "y": 80,
        "owner": null,
        "units": 20
      },
      {
        "id": "pivot-l",
        "type": "relay",
        "x": 300,
        "y": 510,
        "owner": null,
        "units": 14
      },
      {
        "id": "pivot-r",
        "type": "relay",
        "x": 700,
        "y": 510,
        "owner": null,
        "units": 14
      },
      {
        "id": "bank-l",
        "type": "vault",
        "x": 345,
        "y": 880,
        "owner": null,
        "units": 17
      },
      {
        "id": "bank-r",
        "type": "vault",
        "x": 655,
        "y": 880,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "nearwell",
        "type": "vault",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 38
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 34
      },
      {
        "id": "farwell",
        "type": "vault",
        "x": 500,
        "y": 870,
        "owner": null,
        "units": 39
      }
    ],
    "edges": [
      {
        "id": "home-l-roof-l",
        "from": "home-l",
        "to": "roof-l",
        "ticks": 76
      },
      {
        "id": "home-r-roof-r",
        "from": "home-r",
        "to": "roof-r",
        "ticks": 76
      },
      {
        "id": "foot-l-home-l",
        "from": "home-l",
        "to": "foot-l",
        "ticks": 83
      },
      {
        "id": "foot-r-home-r",
        "from": "home-r",
        "to": "foot-r",
        "ticks": 83
      },
      {
        "id": "home-l-pivot-l",
        "from": "home-l",
        "to": "pivot-l",
        "ticks": 79
      },
      {
        "id": "home-r-pivot-r",
        "from": "home-r",
        "to": "pivot-r",
        "ticks": 79
      },
      {
        "id": "gate-l-roof-l",
        "from": "roof-l",
        "to": "gate-l",
        "ticks": 90
      },
      {
        "id": "gate-r-roof-r",
        "from": "roof-r",
        "to": "gate-r",
        "ticks": 90
      },
      {
        "id": "gate-l-nearwell",
        "from": "gate-l",
        "to": "nearwell",
        "ticks": 96,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 44
        }
      },
      {
        "id": "gate-r-nearwell",
        "from": "gate-r",
        "to": "nearwell",
        "ticks": 96,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 44
        }
      },
      {
        "id": "pivot-l-wall",
        "from": "pivot-l",
        "to": "wall",
        "ticks": 83
      },
      {
        "id": "pivot-r-wall",
        "from": "pivot-r",
        "to": "wall",
        "ticks": 83
      },
      {
        "id": "bank-l-foot-l",
        "from": "foot-l",
        "to": "bank-l",
        "ticks": 87
      },
      {
        "id": "bank-r-foot-r",
        "from": "foot-r",
        "to": "bank-r",
        "ticks": 87
      },
      {
        "id": "bank-l-farwell",
        "from": "bank-l",
        "to": "farwell",
        "ticks": 94,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 44
        }
      },
      {
        "id": "bank-r-farwell",
        "from": "bank-r",
        "to": "farwell",
        "ticks": 94,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 44
        }
      },
      {
        "id": "gate-l-pivot-l",
        "from": "pivot-l",
        "to": "gate-l",
        "ticks": 85
      },
      {
        "id": "gate-r-pivot-r",
        "from": "pivot-r",
        "to": "gate-r",
        "ticks": 85
      },
      {
        "id": "bank-l-pivot-l",
        "from": "pivot-l",
        "to": "bank-l",
        "ticks": 83
      },
      {
        "id": "bank-r-pivot-r",
        "from": "pivot-r",
        "to": "bank-r",
        "ticks": 83
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "nearwell",
        "farwell"
      ],
      "siteGoals": {
        "nearwell": 45,
        "farwell": 45
      },
      "scoreGoal": 90,
      "minGarrison": 10
    }
  },
  {
    "id": "null-6-c",
    "title": "The Aperture",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 25,
        "y": 80,
        "owner": "teal",
        "units": 25
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 975,
        "y": 80,
        "owner": "copper",
        "units": 25
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 45,
        "y": 935,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 955,
        "y": 935,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 100,
        "y": 485,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 900,
        "y": 485,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "north-l",
        "type": "bastion",
        "x": 315,
        "y": 90,
        "owner": null,
        "units": 21
      },
      {
        "id": "north-r",
        "type": "bastion",
        "x": 685,
        "y": 90,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "middle-l",
        "type": "relay",
        "x": 340,
        "y": 475,
        "owner": null,
        "units": 14
      },
      {
        "id": "middle-r",
        "type": "relay",
        "x": 660,
        "y": 475,
        "owner": null,
        "units": 14
      },
      {
        "id": "south-l",
        "type": "vault",
        "x": 320,
        "y": 845,
        "owner": null,
        "units": 18
      },
      {
        "id": "south-r",
        "type": "vault",
        "x": 680,
        "y": 845,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "aperture",
        "type": "bastion",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 42
      },
      {
        "id": "axis",
        "type": "relay",
        "x": 500,
        "y": 480,
        "owner": null,
        "units": 30
      },
      {
        "id": "seal",
        "type": "bastion",
        "x": 500,
        "y": 890,
        "owner": null,
        "units": 39
      }
    ],
    "edges": [
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 81
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 81
      },
      {
        "id": "forge-l-root-l",
        "from": "root-l",
        "to": "forge-l",
        "ticks": 82
      },
      {
        "id": "forge-r-root-r",
        "from": "root-r",
        "to": "forge-r",
        "ticks": 82
      },
      {
        "id": "home-l-north-l",
        "from": "home-l",
        "to": "north-l",
        "ticks": 84
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 84
      },
      {
        "id": "root-l-south-l",
        "from": "root-l",
        "to": "south-l",
        "ticks": 85
      },
      {
        "id": "root-r-south-r",
        "from": "root-r",
        "to": "south-r",
        "ticks": 85
      },
      {
        "id": "forge-l-middle-l",
        "from": "forge-l",
        "to": "middle-l",
        "ticks": 82
      },
      {
        "id": "forge-r-middle-r",
        "from": "forge-r",
        "to": "middle-r",
        "ticks": 82
      },
      {
        "id": "aperture-north-l",
        "from": "north-l",
        "to": "aperture",
        "ticks": 87
      },
      {
        "id": "aperture-north-r",
        "from": "north-r",
        "to": "aperture",
        "ticks": 87
      },
      {
        "id": "axis-middle-l",
        "from": "middle-l",
        "to": "axis",
        "ticks": 82
      },
      {
        "id": "axis-middle-r",
        "from": "middle-r",
        "to": "axis",
        "ticks": 82
      },
      {
        "id": "seal-south-l",
        "from": "south-l",
        "to": "seal",
        "ticks": 82
      },
      {
        "id": "seal-south-r",
        "from": "south-r",
        "to": "seal",
        "ticks": 82
      },
      {
        "id": "middle-l-north-l",
        "from": "north-l",
        "to": "middle-l",
        "ticks": 87
      },
      {
        "id": "middle-r-north-r",
        "from": "north-r",
        "to": "middle-r",
        "ticks": 87
      },
      {
        "id": "middle-l-south-l",
        "from": "south-l",
        "to": "middle-l",
        "ticks": 88
      },
      {
        "id": "middle-r-south-r",
        "from": "south-r",
        "to": "middle-r",
        "ticks": 88
      },
      {
        "id": "aperture-axis",
        "from": "aperture",
        "to": "axis",
        "ticks": 92
      },
      {
        "id": "axis-seal",
        "from": "axis",
        "to": "seal",
        "ticks": 92
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "aperture",
        "seal"
      ],
      "ticks": 700
    }
  }
];
export const layouts={
  "exp-proto-circuit": {
    "portrait": {
      "home": [
        500,
        0
      ],
      "rhome": [
        500,
        1000
      ],
      "uplink": [
        0,
        250
      ],
      "ruplink": [
        0,
        750
      ],
      "key-north": [
        0,
        500
      ],
      "lowlink": [
        1000,
        250
      ],
      "rlowlink": [
        1000,
        750
      ],
      "key-south": [
        1000,
        500
      ],
      "vault": [
        500,
        250
      ],
      "rvault": [
        500,
        750
      ],
      "wall": [
        500,
        500
      ],
      "north-cache": [
        0,
        0
      ],
      "rnorth-cache": [
        0,
        1000
      ],
      "south-cache": [
        1000,
        0
      ],
      "rsouth-cache": [
        1000,
        1000
      ]
    },
    "landscape": {
      "home": [
        0,
        500
      ],
      "rhome": [
        1000,
        500
      ],
      "uplink": [
        250,
        0
      ],
      "ruplink": [
        750,
        0
      ],
      "key-north": [
        500,
        0
      ],
      "lowlink": [
        250,
        1000
      ],
      "rlowlink": [
        750,
        1000
      ],
      "key-south": [
        500,
        1000
      ],
      "vault": [
        250,
        500
      ],
      "rvault": [
        750,
        500
      ],
      "wall": [
        500,
        500
      ],
      "north-cache": [
        0,
        0
      ],
      "rnorth-cache": [
        1000,
        0
      ],
      "south-cache": [
        0,
        1000
      ],
      "rsouth-cache": [
        1000,
        1000
      ]
    }
  },
  "exp-proto-commit": {
    "portrait": {
      "home": [
        500,
        0
      ],
      "rhome": [
        500,
        1000
      ],
      "launch": [
        0,
        0
      ],
      "rlaunch": [
        0,
        1000
      ],
      "lastdock": [
        1000,
        0
      ],
      "rlastdock": [
        1000,
        1000
      ],
      "drift": [
        0,
        250
      ],
      "rdrift": [
        0,
        750
      ],
      "north": [
        0,
        500
      ],
      "channel": [
        500,
        250
      ],
      "rchannel": [
        500,
        750
      ],
      "depot": [
        500,
        500
      ],
      "shoal": [
        1000,
        250
      ],
      "rshoal": [
        1000,
        750
      ],
      "south": [
        1000,
        500
      ]
    },
    "landscape": {
      "home": [
        0,
        500
      ],
      "rhome": [
        1000,
        500
      ],
      "launch": [
        0,
        0
      ],
      "rlaunch": [
        1000,
        0
      ],
      "lastdock": [
        0,
        1000
      ],
      "rlastdock": [
        1000,
        1000
      ],
      "drift": [
        250,
        0
      ],
      "rdrift": [
        750,
        0
      ],
      "north": [
        500,
        0
      ],
      "channel": [
        250,
        500
      ],
      "rchannel": [
        750,
        500
      ],
      "depot": [
        500,
        500
      ],
      "shoal": [
        250,
        1000
      ],
      "rshoal": [
        750,
        1000
      ],
      "south": [
        500,
        1000
      ]
    }
  },
  "exp-proto-final": {
    "portrait": {
      "home": [
        0,
        0
      ],
      "rhome": [
        0,
        1000
      ],
      "root": [
        1000,
        0
      ],
      "rroot": [
        1000,
        1000
      ],
      "link": [
        500,
        0
      ],
      "rlink": [
        500,
        1000
      ],
      "nforge": [
        0,
        250
      ],
      "rnforge": [
        0,
        750
      ],
      "north": [
        0,
        500
      ],
      "vault": [
        500,
        250
      ],
      "rvault": [
        500,
        750
      ],
      "crown": [
        500,
        500
      ],
      "sforge": [
        1000,
        250
      ],
      "rsforge": [
        1000,
        750
      ],
      "south": [
        1000,
        500
      ]
    },
    "landscape": {
      "home": [
        0,
        0
      ],
      "rhome": [
        1000,
        0
      ],
      "root": [
        0,
        1000
      ],
      "rroot": [
        1000,
        1000
      ],
      "link": [
        0,
        500
      ],
      "rlink": [
        1000,
        500
      ],
      "nforge": [
        250,
        0
      ],
      "rnforge": [
        750,
        0
      ],
      "north": [
        500,
        0
      ],
      "vault": [
        250,
        500
      ],
      "rvault": [
        750,
        500
      ],
      "crown": [
        500,
        500
      ],
      "sforge": [
        250,
        1000
      ],
      "rsforge": [
        750,
        1000
      ],
      "south": [
        500,
        1000
      ]
    }
  },
  "foundry-2-a": {
    "portrait": {
      "home-l": [
        556,
        35
      ],
      "home-r": [
        556,
        965
      ],
      "north-l": [
        20,
        178
      ],
      "north-r": [
        20,
        822
      ],
      "south-l": [
        980,
        178
      ],
      "south-r": [
        980,
        822
      ],
      "join-l": [
        529,
        275
      ],
      "join-r": [
        529,
        725
      ],
      "northstep-l": [
        0,
        0
      ],
      "northstep-r": [
        0,
        1000
      ],
      "southstep-l": [
        1000,
        0
      ],
      "southstep-r": [
        1000,
        1000
      ],
      "north-key": [
        42,
        500
      ],
      "bridge-key": [
        500,
        500
      ],
      "south-key": [
        958,
        500
      ]
    },
    "landscape": {
      "home-l": [
        35,
        556
      ],
      "home-r": [
        965,
        556
      ],
      "north-l": [
        178,
        20
      ],
      "north-r": [
        822,
        20
      ],
      "south-l": [
        178,
        980
      ],
      "south-r": [
        822,
        980
      ],
      "join-l": [
        275,
        529
      ],
      "join-r": [
        725,
        529
      ],
      "northstep-l": [
        0,
        0
      ],
      "northstep-r": [
        1000,
        0
      ],
      "southstep-l": [
        0,
        1000
      ],
      "southstep-r": [
        1000,
        1000
      ],
      "north-key": [
        500,
        42
      ],
      "bridge-key": [
        500,
        500
      ],
      "south-key": [
        500,
        958
      ]
    }
  },
  "foundry-2-b": {
    "portrait": {
      "home-l": [
        555,
        60
      ],
      "home-r": [
        555,
        940
      ],
      "roof-l": [
        26,
        135
      ],
      "roof-r": [
        26,
        865
      ],
      "basin-l": [
        974,
        135
      ],
      "basin-r": [
        974,
        865
      ],
      "keep-l": [
        522,
        425
      ],
      "keep-r": [
        522,
        575
      ],
      "nforge-l": [
        13,
        290
      ],
      "nforge-r": [
        13,
        710
      ],
      "sforge-l": [
        987,
        290
      ],
      "sforge-r": [
        987,
        710
      ],
      "upper": [
        0,
        500
      ],
      "anvil": [
        510,
        500
      ],
      "lower": [
        1000,
        500
      ]
    },
    "landscape": {
      "home-l": [
        60,
        555
      ],
      "home-r": [
        940,
        555
      ],
      "roof-l": [
        135,
        26
      ],
      "roof-r": [
        865,
        26
      ],
      "basin-l": [
        135,
        974
      ],
      "basin-r": [
        865,
        974
      ],
      "keep-l": [
        425,
        522
      ],
      "keep-r": [
        575,
        522
      ],
      "nforge-l": [
        290,
        13
      ],
      "nforge-r": [
        710,
        13
      ],
      "sforge-l": [
        290,
        987
      ],
      "sforge-r": [
        710,
        987
      ],
      "upper": [
        500,
        0
      ],
      "anvil": [
        500,
        510
      ],
      "lower": [
        500,
        1000
      ]
    }
  },
  "foundry-3-a": {
    "portrait": {
      "home-l": [
        500,
        0
      ],
      "home-r": [
        500,
        1000
      ],
      "reservoir-l": [
        0,
        75
      ],
      "reservoir-r": [
        0,
        925
      ],
      "field-l": [
        1000,
        75
      ],
      "field-r": [
        1000,
        925
      ],
      "north-l": [
        28,
        325
      ],
      "north-r": [
        28,
        675
      ],
      "current-l": [
        475,
        215
      ],
      "current-r": [
        475,
        785
      ],
      "south-l": [
        972,
        325
      ],
      "south-r": [
        972,
        675
      ],
      "upper": [
        56,
        500
      ],
      "quench": [
        450,
        500
      ],
      "lower": [
        944,
        500
      ]
    },
    "landscape": {
      "home-l": [
        0,
        500
      ],
      "home-r": [
        1000,
        500
      ],
      "reservoir-l": [
        75,
        0
      ],
      "reservoir-r": [
        925,
        0
      ],
      "field-l": [
        75,
        1000
      ],
      "field-r": [
        925,
        1000
      ],
      "north-l": [
        325,
        28
      ],
      "north-r": [
        675,
        28
      ],
      "current-l": [
        215,
        475
      ],
      "current-r": [
        785,
        475
      ],
      "south-l": [
        325,
        972
      ],
      "south-r": [
        675,
        972
      ],
      "upper": [
        500,
        56
      ],
      "quench": [
        500,
        450
      ],
      "lower": [
        500,
        944
      ]
    }
  },
  "foundry-3-b": {
    "portrait": {
      "home-l": [
        944,
        45
      ],
      "home-r": [
        944,
        955
      ],
      "forge-l": [
        56,
        45
      ],
      "forge-r": [
        56,
        955
      ],
      "root-l": [
        450,
        0
      ],
      "root-r": [
        450,
        1000
      ],
      "north-l": [
        28,
        295
      ],
      "north-r": [
        28,
        705
      ],
      "gate-l": [
        475,
        188
      ],
      "gate-r": [
        475,
        812
      ],
      "lower-l": [
        972,
        295
      ],
      "lower-r": [
        972,
        705
      ],
      "hammer": [
        0,
        500
      ],
      "shaft": [
        500,
        500
      ],
      "foot": [
        1000,
        500
      ]
    },
    "landscape": {
      "home-l": [
        45,
        944
      ],
      "home-r": [
        955,
        944
      ],
      "forge-l": [
        45,
        56
      ],
      "forge-r": [
        955,
        56
      ],
      "root-l": [
        0,
        450
      ],
      "root-r": [
        1000,
        450
      ],
      "north-l": [
        295,
        28
      ],
      "north-r": [
        705,
        28
      ],
      "gate-l": [
        188,
        475
      ],
      "gate-r": [
        812,
        475
      ],
      "lower-l": [
        295,
        972
      ],
      "lower-r": [
        705,
        972
      ],
      "hammer": [
        500,
        0
      ],
      "shaft": [
        500,
        500
      ],
      "foot": [
        500,
        1000
      ]
    }
  },
  "foundry-4-a": {
    "portrait": {
      "home-l": [
        556,
        35
      ],
      "home-r": [
        556,
        965
      ],
      "top-l": [
        0,
        0
      ],
      "top-r": [
        0,
        1000
      ],
      "bottom-l": [
        1000,
        0
      ],
      "bottom-r": [
        1000,
        1000
      ],
      "roof-l": [
        21,
        188
      ],
      "roof-r": [
        21,
        812
      ],
      "bank-l": [
        528,
        285
      ],
      "bank-r": [
        528,
        715
      ],
      "foot-l": [
        979,
        188
      ],
      "foot-r": [
        979,
        812
      ],
      "rivet-a": [
        42,
        500
      ],
      "rivet-b": [
        500,
        500
      ],
      "rivet-c": [
        958,
        500
      ]
    },
    "landscape": {
      "home-l": [
        35,
        556
      ],
      "home-r": [
        965,
        556
      ],
      "top-l": [
        0,
        0
      ],
      "top-r": [
        1000,
        0
      ],
      "bottom-l": [
        0,
        1000
      ],
      "bottom-r": [
        1000,
        1000
      ],
      "roof-l": [
        188,
        21
      ],
      "roof-r": [
        812,
        21
      ],
      "bank-l": [
        285,
        528
      ],
      "bank-r": [
        715,
        528
      ],
      "foot-l": [
        188,
        979
      ],
      "foot-r": [
        812,
        979
      ],
      "rivet-a": [
        500,
        42
      ],
      "rivet-b": [
        500,
        500
      ],
      "rivet-c": [
        500,
        958
      ]
    }
  },
  "foundry-4-b": {
    "portrait": {
      "home-l": [
        545,
        60
      ],
      "home-r": [
        545,
        940
      ],
      "roof-l": [
        42,
        0
      ],
      "roof-r": [
        42,
        1000
      ],
      "foot-l": [
        958,
        0
      ],
      "foot-r": [
        958,
        1000
      ],
      "arch-l": [
        21,
        195
      ],
      "arch-r": [
        21,
        805
      ],
      "mold-l": [
        523,
        310
      ],
      "mold-r": [
        523,
        690
      ],
      "ledge-l": [
        979,
        195
      ],
      "ledge-r": [
        979,
        805
      ],
      "upper": [
        0,
        500
      ],
      "center": [
        500,
        500
      ],
      "lower": [
        1000,
        500
      ]
    },
    "landscape": {
      "home-l": [
        60,
        545
      ],
      "home-r": [
        940,
        545
      ],
      "roof-l": [
        0,
        42
      ],
      "roof-r": [
        1000,
        42
      ],
      "foot-l": [
        0,
        958
      ],
      "foot-r": [
        1000,
        958
      ],
      "arch-l": [
        195,
        21
      ],
      "arch-r": [
        805,
        21
      ],
      "mold-l": [
        310,
        523
      ],
      "mold-r": [
        690,
        523
      ],
      "ledge-l": [
        195,
        979
      ],
      "ledge-r": [
        805,
        979
      ],
      "upper": [
        500,
        0
      ],
      "center": [
        500,
        500
      ],
      "lower": [
        500,
        1000
      ]
    }
  },
  "foundry-5-a": {
    "portrait": {
      "home-l": [
        500,
        0
      ],
      "home-r": [
        500,
        1000
      ],
      "gate-l": [
        0,
        75
      ],
      "gate-r": [
        0,
        925
      ],
      "forge-l": [
        1000,
        75
      ],
      "forge-r": [
        1000,
        925
      ],
      "top-l": [
        28,
        325
      ],
      "top-r": [
        28,
        675
      ],
      "bridge-l": [
        475,
        215
      ],
      "bridge-r": [
        475,
        785
      ],
      "reserve-l": [
        972,
        325
      ],
      "reserve-r": [
        972,
        675
      ],
      "north": [
        56,
        500
      ],
      "wall": [
        450,
        500
      ],
      "molten": [
        944,
        500
      ]
    },
    "landscape": {
      "home-l": [
        0,
        500
      ],
      "home-r": [
        1000,
        500
      ],
      "gate-l": [
        75,
        0
      ],
      "gate-r": [
        925,
        0
      ],
      "forge-l": [
        75,
        1000
      ],
      "forge-r": [
        925,
        1000
      ],
      "top-l": [
        325,
        28
      ],
      "top-r": [
        675,
        28
      ],
      "bridge-l": [
        215,
        475
      ],
      "bridge-r": [
        785,
        475
      ],
      "reserve-l": [
        325,
        972
      ],
      "reserve-r": [
        675,
        972
      ],
      "north": [
        500,
        56
      ],
      "wall": [
        500,
        450
      ],
      "molten": [
        500,
        944
      ]
    }
  },
  "foundry-5-b": {
    "portrait": {
      "home-l": [
        56,
        45
      ],
      "home-r": [
        56,
        955
      ],
      "root-l": [
        944,
        45
      ],
      "root-r": [
        944,
        955
      ],
      "relay-l": [
        450,
        0
      ],
      "relay-r": [
        450,
        1000
      ],
      "forge-l": [
        28,
        295
      ],
      "forge-r": [
        28,
        705
      ],
      "keep-l": [
        475,
        188
      ],
      "keep-r": [
        475,
        812
      ],
      "vault-l": [
        972,
        295
      ],
      "vault-r": [
        972,
        705
      ],
      "north": [
        0,
        500
      ],
      "smithy": [
        500,
        500
      ],
      "south": [
        1000,
        500
      ]
    },
    "landscape": {
      "home-l": [
        45,
        56
      ],
      "home-r": [
        955,
        56
      ],
      "root-l": [
        45,
        944
      ],
      "root-r": [
        955,
        944
      ],
      "relay-l": [
        0,
        450
      ],
      "relay-r": [
        1000,
        450
      ],
      "forge-l": [
        295,
        28
      ],
      "forge-r": [
        705,
        28
      ],
      "keep-l": [
        188,
        475
      ],
      "keep-r": [
        812,
        475
      ],
      "vault-l": [
        295,
        972
      ],
      "vault-r": [
        705,
        972
      ],
      "north": [
        500,
        0
      ],
      "smithy": [
        500,
        500
      ],
      "south": [
        500,
        1000
      ]
    }
  },
  "foundry-6-a": {
    "portrait": {
      "home-l": [
        556,
        35
      ],
      "home-r": [
        556,
        965
      ],
      "reserve-l": [
        0,
        0
      ],
      "reserve-r": [
        0,
        1000
      ],
      "forge-l": [
        1000,
        0
      ],
      "forge-r": [
        1000,
        1000
      ],
      "north-l": [
        21,
        188
      ],
      "north-r": [
        21,
        812
      ],
      "wall-l": [
        528,
        285
      ],
      "wall-r": [
        528,
        715
      ],
      "south-l": [
        979,
        188
      ],
      "south-r": [
        979,
        812
      ],
      "key-a": [
        42,
        500
      ],
      "key-b": [
        500,
        500
      ],
      "key-c": [
        958,
        500
      ]
    },
    "landscape": {
      "home-l": [
        35,
        556
      ],
      "home-r": [
        965,
        556
      ],
      "reserve-l": [
        0,
        0
      ],
      "reserve-r": [
        1000,
        0
      ],
      "forge-l": [
        0,
        1000
      ],
      "forge-r": [
        1000,
        1000
      ],
      "north-l": [
        188,
        21
      ],
      "north-r": [
        812,
        21
      ],
      "wall-l": [
        285,
        528
      ],
      "wall-r": [
        715,
        528
      ],
      "south-l": [
        188,
        979
      ],
      "south-r": [
        812,
        979
      ],
      "key-a": [
        500,
        42
      ],
      "key-b": [
        500,
        500
      ],
      "key-c": [
        500,
        958
      ]
    }
  },
  "foundry-6-b": {
    "portrait": {
      "home-l": [
        545,
        60
      ],
      "home-r": [
        545,
        940
      ],
      "vault-l": [
        958,
        0
      ],
      "vault-r": [
        958,
        1000
      ],
      "forge-l": [
        42,
        0
      ],
      "forge-r": [
        42,
        1000
      ],
      "north-l": [
        21,
        195
      ],
      "north-r": [
        21,
        805
      ],
      "bridge-l": [
        523,
        310
      ],
      "bridge-r": [
        523,
        690
      ],
      "keep-l": [
        979,
        195
      ],
      "keep-r": [
        979,
        805
      ],
      "heat": [
        0,
        500
      ],
      "charge": [
        500,
        500
      ],
      "shield": [
        1000,
        500
      ]
    },
    "landscape": {
      "home-l": [
        60,
        545
      ],
      "home-r": [
        940,
        545
      ],
      "vault-l": [
        0,
        958
      ],
      "vault-r": [
        1000,
        958
      ],
      "forge-l": [
        0,
        42
      ],
      "forge-r": [
        1000,
        42
      ],
      "north-l": [
        195,
        21
      ],
      "north-r": [
        805,
        21
      ],
      "bridge-l": [
        310,
        523
      ],
      "bridge-r": [
        690,
        523
      ],
      "keep-l": [
        195,
        979
      ],
      "keep-r": [
        805,
        979
      ],
      "heat": [
        500,
        0
      ],
      "charge": [
        500,
        500
      ],
      "shield": [
        500,
        1000
      ]
    }
  },
  "foundry-6-c": {
    "portrait": {
      "home-l": [
        0,
        75
      ],
      "home-r": [
        0,
        925
      ],
      "root-l": [
        1000,
        75
      ],
      "root-r": [
        1000,
        925
      ],
      "forge-l": [
        500,
        0
      ],
      "forge-r": [
        500,
        1000
      ],
      "north-l": [
        28,
        325
      ],
      "north-r": [
        28,
        675
      ],
      "reserve-l": [
        475,
        215
      ],
      "reserve-r": [
        475,
        785
      ],
      "south-l": [
        972,
        325
      ],
      "south-r": [
        972,
        675
      ],
      "crown-n": [
        56,
        500
      ],
      "crown-mid": [
        450,
        500
      ],
      "crown-s": [
        944,
        500
      ]
    },
    "landscape": {
      "home-l": [
        75,
        0
      ],
      "home-r": [
        925,
        0
      ],
      "root-l": [
        75,
        1000
      ],
      "root-r": [
        925,
        1000
      ],
      "forge-l": [
        0,
        500
      ],
      "forge-r": [
        1000,
        500
      ],
      "north-l": [
        325,
        28
      ],
      "north-r": [
        675,
        28
      ],
      "reserve-l": [
        215,
        475
      ],
      "reserve-r": [
        785,
        475
      ],
      "south-l": [
        325,
        972
      ],
      "south-r": [
        675,
        972
      ],
      "crown-n": [
        500,
        56
      ],
      "crown-mid": [
        500,
        450
      ],
      "crown-s": [
        500,
        944
      ]
    }
  },
  "null-proto-ring": {
    "portrait": {
      "home-0": [
        500,
        0
      ],
      "forge-0": [
        175,
        80
      ],
      "keep-0": [
        825,
        80
      ],
      "bridge-0": [
        500,
        240
      ],
      "mark-0": [
        900,
        450
      ],
      "home-1": [
        900,
        940
      ],
      "forge-1": [
        900,
        680
      ],
      "keep-1": [
        610,
        980
      ],
      "bridge-1": [
        650,
        670
      ],
      "mark-1": [
        500,
        840
      ],
      "home-2": [
        100,
        940
      ],
      "forge-2": [
        390,
        980
      ],
      "keep-2": [
        100,
        680
      ],
      "bridge-2": [
        350,
        670
      ],
      "mark-2": [
        100,
        450
      ]
    },
    "landscape": {
      "home-0": [
        0,
        500
      ],
      "forge-0": [
        80,
        175
      ],
      "keep-0": [
        80,
        825
      ],
      "bridge-0": [
        240,
        500
      ],
      "mark-0": [
        450,
        900
      ],
      "home-1": [
        940,
        900
      ],
      "forge-1": [
        680,
        900
      ],
      "keep-1": [
        980,
        610
      ],
      "bridge-1": [
        670,
        650
      ],
      "mark-1": [
        840,
        500
      ],
      "home-2": [
        940,
        100
      ],
      "forge-2": [
        980,
        390
      ],
      "keep-2": [
        680,
        100
      ],
      "bridge-2": [
        670,
        350
      ],
      "mark-2": [
        450,
        100
      ]
    }
  },
  "null-proto-quota": {
    "portrait": {
      "home-l": [
        500,
        35
      ],
      "home-r": [
        500,
        965
      ],
      "pool-l": [
        900,
        70
      ],
      "pool-r": [
        900,
        930
      ],
      "forge-l": [
        100,
        160
      ],
      "forge-r": [
        100,
        840
      ],
      "route-l": [
        210,
        300
      ],
      "route-r": [
        210,
        700
      ],
      "wall-l": [
        730,
        320
      ],
      "wall-r": [
        730,
        680
      ],
      "pivot-l": [
        500,
        250
      ],
      "pivot-r": [
        500,
        750
      ],
      "well-north": [
        90,
        500
      ],
      "well-south": [
        910,
        500
      ],
      "junction": [
        500,
        500
      ]
    },
    "landscape": {
      "home-l": [
        35,
        500
      ],
      "home-r": [
        965,
        500
      ],
      "pool-l": [
        70,
        900
      ],
      "pool-r": [
        930,
        900
      ],
      "forge-l": [
        160,
        100
      ],
      "forge-r": [
        840,
        100
      ],
      "route-l": [
        300,
        210
      ],
      "route-r": [
        700,
        210
      ],
      "wall-l": [
        320,
        730
      ],
      "wall-r": [
        680,
        730
      ],
      "pivot-l": [
        250,
        500
      ],
      "pivot-r": [
        750,
        500
      ],
      "well-north": [
        500,
        90
      ],
      "well-south": [
        500,
        910
      ],
      "junction": [
        500,
        500
      ]
    }
  },
  "null-proto-hold": {
    "portrait": {
      "home-l": [
        470,
        30
      ],
      "home-r": [
        470,
        970
      ],
      "spare-l": [
        920,
        200
      ],
      "spare-r": [
        920,
        800
      ],
      "upper-l": [
        60,
        190
      ],
      "upper-r": [
        60,
        810
      ],
      "cut-l": [
        450,
        170
      ],
      "cut-r": [
        450,
        830
      ],
      "ridge-l": [
        100,
        355
      ],
      "ridge-r": [
        100,
        645
      ],
      "bank-l": [
        840,
        350
      ],
      "bank-r": [
        840,
        650
      ],
      "anchor": [
        80,
        500
      ],
      "hinge": [
        470,
        500
      ],
      "mirror": [
        875,
        500
      ]
    },
    "landscape": {
      "home-l": [
        30,
        470
      ],
      "home-r": [
        970,
        470
      ],
      "spare-l": [
        200,
        920
      ],
      "spare-r": [
        800,
        920
      ],
      "upper-l": [
        190,
        60
      ],
      "upper-r": [
        810,
        60
      ],
      "cut-l": [
        170,
        450
      ],
      "cut-r": [
        830,
        450
      ],
      "ridge-l": [
        355,
        100
      ],
      "ridge-r": [
        645,
        100
      ],
      "bank-l": [
        350,
        840
      ],
      "bank-r": [
        650,
        840
      ],
      "anchor": [
        500,
        80
      ],
      "hinge": [
        500,
        470
      ],
      "mirror": [
        500,
        875
      ]
    }
  },
  "null-2-a": {
    "portrait": {
      "home-l": [
        500,
        30
      ],
      "home-r": [
        500,
        970
      ],
      "north-l": [
        40,
        100
      ],
      "north-r": [
        40,
        900
      ],
      "ruin-l": [
        80,
        330
      ],
      "ruin-r": [
        80,
        670
      ],
      "cut-l": [
        480,
        235
      ],
      "cut-r": [
        480,
        765
      ],
      "south-l": [
        930,
        145
      ],
      "south-r": [
        930,
        855
      ],
      "bank-l": [
        840,
        345
      ],
      "bank-r": [
        840,
        655
      ],
      "gate": [
        520,
        500
      ],
      "star": [
        80,
        500
      ],
      "reserve": [
        880,
        500
      ]
    },
    "landscape": {
      "home-l": [
        30,
        500
      ],
      "home-r": [
        970,
        500
      ],
      "north-l": [
        100,
        40
      ],
      "north-r": [
        900,
        40
      ],
      "ruin-l": [
        330,
        80
      ],
      "ruin-r": [
        670,
        80
      ],
      "cut-l": [
        235,
        480
      ],
      "cut-r": [
        765,
        480
      ],
      "south-l": [
        145,
        930
      ],
      "south-r": [
        855,
        930
      ],
      "bank-l": [
        345,
        840
      ],
      "bank-r": [
        655,
        840
      ],
      "gate": [
        500,
        520
      ],
      "star": [
        500,
        80
      ],
      "reserve": [
        500,
        880
      ]
    }
  },
  "null-2-b": {
    "portrait": {
      "home-l": [
        490,
        25
      ],
      "home-r": [
        490,
        975
      ],
      "north-l": [
        40,
        160
      ],
      "north-r": [
        40,
        840
      ],
      "reserve-l": [
        80,
        350
      ],
      "reserve-r": [
        80,
        650
      ],
      "cut-l": [
        510,
        200
      ],
      "cut-r": [
        510,
        800
      ],
      "south-l": [
        940,
        170
      ],
      "south-r": [
        940,
        830
      ],
      "bank-l": [
        835,
        350
      ],
      "bank-r": [
        835,
        650
      ],
      "pass": [
        480,
        500
      ],
      "northwall": [
        95,
        500
      ],
      "lower": [
        850,
        500
      ]
    },
    "landscape": {
      "home-l": [
        25,
        490
      ],
      "home-r": [
        975,
        490
      ],
      "north-l": [
        160,
        40
      ],
      "north-r": [
        840,
        40
      ],
      "reserve-l": [
        350,
        80
      ],
      "reserve-r": [
        650,
        80
      ],
      "cut-l": [
        200,
        510
      ],
      "cut-r": [
        800,
        510
      ],
      "south-l": [
        170,
        940
      ],
      "south-r": [
        830,
        940
      ],
      "bank-l": [
        350,
        835
      ],
      "bank-r": [
        650,
        835
      ],
      "pass": [
        500,
        480
      ],
      "northwall": [
        500,
        95
      ],
      "lower": [
        500,
        850
      ]
    }
  },
  "null-3-b": {
    "portrait": {
      "home-l": [
        500,
        0
      ],
      "home-r": [
        500,
        1000
      ],
      "root-l": [
        920,
        135
      ],
      "root-r": [
        920,
        865
      ],
      "roof-l": [
        55,
        145
      ],
      "roof-r": [
        55,
        855
      ],
      "arch-l": [
        100,
        335
      ],
      "arch-r": [
        100,
        665
      ],
      "mid-l": [
        470,
        260
      ],
      "mid-r": [
        470,
        740
      ],
      "foot-l": [
        840,
        350
      ],
      "foot-r": [
        840,
        650
      ],
      "upper": [
        110,
        500
      ],
      "barricade": [
        490,
        500
      ],
      "lower": [
        910,
        500
      ]
    },
    "landscape": {
      "home-l": [
        0,
        500
      ],
      "home-r": [
        1000,
        500
      ],
      "root-l": [
        135,
        920
      ],
      "root-r": [
        865,
        920
      ],
      "roof-l": [
        145,
        55
      ],
      "roof-r": [
        855,
        55
      ],
      "arch-l": [
        335,
        100
      ],
      "arch-r": [
        665,
        100
      ],
      "mid-l": [
        260,
        470
      ],
      "mid-r": [
        740,
        470
      ],
      "foot-l": [
        350,
        840
      ],
      "foot-r": [
        650,
        840
      ],
      "upper": [
        500,
        110
      ],
      "barricade": [
        500,
        490
      ],
      "lower": [
        500,
        910
      ]
    }
  },
  "null-3-a": {
    "portrait": {
      "home-0": [
        490,
        0
      ],
      "forge-0": [
        186,
        100
      ],
      "gate-0": [
        744,
        1
      ],
      "lens-0": [
        505,
        335
      ],
      "home-1": [
        965,
        869
      ],
      "forge-1": [
        946,
        492
      ],
      "gate-1": [
        747,
        981
      ],
      "lens-1": [
        594,
        720
      ],
      "home-2": [
        25,
        928
      ],
      "forge-2": [
        263,
        875
      ],
      "gate-2": [
        54,
        488
      ],
      "lens-2": [
        212,
        668
      ],
      "parallax": [
        490,
        550
      ]
    },
    "landscape": {
      "home-0": [
        0,
        490
      ],
      "forge-0": [
        100,
        186
      ],
      "gate-0": [
        1,
        744
      ],
      "lens-0": [
        335,
        505
      ],
      "home-1": [
        869,
        965
      ],
      "forge-1": [
        492,
        946
      ],
      "gate-1": [
        981,
        747
      ],
      "lens-1": [
        720,
        594
      ],
      "home-2": [
        928,
        25
      ],
      "forge-2": [
        875,
        263
      ],
      "gate-2": [
        488,
        54
      ],
      "lens-2": [
        668,
        212
      ],
      "parallax": [
        550,
        490
      ]
    }
  },
  "null-4-a": {
    "portrait": {
      "home-l": [
        500,
        40
      ],
      "home-r": [
        500,
        960
      ],
      "north-l": [
        40,
        130
      ],
      "north-r": [
        40,
        870
      ],
      "south-l": [
        925,
        150
      ],
      "south-r": [
        925,
        850
      ],
      "bank-l": [
        520,
        340
      ],
      "bank-r": [
        520,
        660
      ],
      "forge-l": [
        40,
        330
      ],
      "forge-r": [
        40,
        670
      ],
      "wall-l": [
        900,
        345
      ],
      "wall-r": [
        900,
        655
      ],
      "polar": [
        40,
        500
      ],
      "equator": [
        520,
        500
      ],
      "wake": [
        910,
        500
      ]
    },
    "landscape": {
      "home-l": [
        40,
        500
      ],
      "home-r": [
        960,
        500
      ],
      "north-l": [
        130,
        40
      ],
      "north-r": [
        870,
        40
      ],
      "south-l": [
        150,
        925
      ],
      "south-r": [
        850,
        925
      ],
      "bank-l": [
        340,
        520
      ],
      "bank-r": [
        660,
        520
      ],
      "forge-l": [
        330,
        40
      ],
      "forge-r": [
        670,
        40
      ],
      "wall-l": [
        345,
        900
      ],
      "wall-r": [
        655,
        900
      ],
      "polar": [
        500,
        40
      ],
      "equator": [
        500,
        520
      ],
      "wake": [
        500,
        910
      ]
    }
  },
  "null-4-b": {
    "portrait": {
      "home-l": [
        520,
        35
      ],
      "home-r": [
        520,
        965
      ],
      "north-l": [
        55,
        120
      ],
      "north-r": [
        55,
        880
      ],
      "south-l": [
        910,
        140
      ],
      "south-r": [
        910,
        860
      ],
      "relay-l": [
        80,
        315
      ],
      "relay-r": [
        80,
        685
      ],
      "keep-l": [
        520,
        330
      ],
      "keep-r": [
        520,
        670
      ],
      "staging-l": [
        880,
        325
      ],
      "staging-r": [
        880,
        675
      ],
      "coldwell": [
        100,
        500
      ],
      "icewall": [
        500,
        500
      ],
      "siltwell": [
        880,
        500
      ]
    },
    "landscape": {
      "home-l": [
        35,
        520
      ],
      "home-r": [
        965,
        520
      ],
      "north-l": [
        120,
        55
      ],
      "north-r": [
        880,
        55
      ],
      "south-l": [
        140,
        910
      ],
      "south-r": [
        860,
        910
      ],
      "relay-l": [
        315,
        80
      ],
      "relay-r": [
        685,
        80
      ],
      "keep-l": [
        330,
        520
      ],
      "keep-r": [
        670,
        520
      ],
      "staging-l": [
        325,
        880
      ],
      "staging-r": [
        675,
        880
      ],
      "coldwell": [
        500,
        100
      ],
      "icewall": [
        500,
        500
      ],
      "siltwell": [
        500,
        880
      ]
    }
  },
  "null-5-a": {
    "portrait": {
      "home-l": [
        470,
        25
      ],
      "home-r": [
        470,
        975
      ],
      "spare-l": [
        950,
        105
      ],
      "spare-r": [
        950,
        895
      ],
      "forge-l": [
        40,
        155
      ],
      "forge-r": [
        40,
        845
      ],
      "cut-l": [
        500,
        225
      ],
      "cut-r": [
        500,
        775
      ],
      "upper-l": [
        120,
        350
      ],
      "upper-r": [
        120,
        650
      ],
      "lower-l": [
        835,
        350
      ],
      "lower-r": [
        835,
        650
      ],
      "lens": [
        100,
        500
      ],
      "rift": [
        500,
        500
      ],
      "wake": [
        900,
        500
      ]
    },
    "landscape": {
      "home-l": [
        25,
        470
      ],
      "home-r": [
        975,
        470
      ],
      "spare-l": [
        105,
        950
      ],
      "spare-r": [
        895,
        950
      ],
      "forge-l": [
        155,
        40
      ],
      "forge-r": [
        845,
        40
      ],
      "cut-l": [
        225,
        500
      ],
      "cut-r": [
        775,
        500
      ],
      "upper-l": [
        350,
        120
      ],
      "upper-r": [
        650,
        120
      ],
      "lower-l": [
        350,
        835
      ],
      "lower-r": [
        650,
        835
      ],
      "lens": [
        500,
        100
      ],
      "rift": [
        500,
        500
      ],
      "wake": [
        500,
        900
      ]
    }
  },
  "null-5-b": {
    "portrait": {
      "home-l": [
        470,
        50
      ],
      "home-r": [
        470,
        950
      ],
      "forge-l": [
        45,
        120
      ],
      "forge-r": [
        45,
        880
      ],
      "vault-l": [
        955,
        145
      ],
      "vault-r": [
        955,
        855
      ],
      "cut-l": [
        470,
        250
      ],
      "cut-r": [
        470,
        750
      ],
      "ncap-l": [
        85,
        350
      ],
      "ncap-r": [
        85,
        650
      ],
      "scap-l": [
        845,
        350
      ],
      "scap-r": [
        845,
        650
      ],
      "anchor": [
        90,
        500
      ],
      "bridge": [
        490,
        500
      ],
      "well": [
        880,
        500
      ]
    },
    "landscape": {
      "home-l": [
        50,
        470
      ],
      "home-r": [
        950,
        470
      ],
      "forge-l": [
        120,
        45
      ],
      "forge-r": [
        880,
        45
      ],
      "vault-l": [
        145,
        955
      ],
      "vault-r": [
        855,
        955
      ],
      "cut-l": [
        250,
        470
      ],
      "cut-r": [
        750,
        470
      ],
      "ncap-l": [
        350,
        85
      ],
      "ncap-r": [
        650,
        85
      ],
      "scap-l": [
        350,
        845
      ],
      "scap-r": [
        650,
        845
      ],
      "anchor": [
        500,
        90
      ],
      "bridge": [
        500,
        490
      ],
      "well": [
        500,
        880
      ]
    }
  },
  "null-6-a": {
    "portrait": {
      "home-l": [
        500,
        25
      ],
      "home-r": [
        500,
        975
      ],
      "root-l": [
        915,
        170
      ],
      "root-r": [
        915,
        830
      ],
      "upper-l": [
        45,
        150
      ],
      "upper-r": [
        45,
        850
      ],
      "mark-l": [
        95,
        350
      ],
      "mark-r": [
        95,
        650
      ],
      "cut-l": [
        510,
        235
      ],
      "cut-r": [
        510,
        765
      ],
      "lower-l": [
        835,
        350
      ],
      "lower-r": [
        835,
        650
      ],
      "hinge": [
        520,
        500
      ],
      "northwall": [
        90,
        500
      ],
      "southmark": [
        885,
        500
      ]
    },
    "landscape": {
      "home-l": [
        25,
        500
      ],
      "home-r": [
        975,
        500
      ],
      "root-l": [
        170,
        915
      ],
      "root-r": [
        830,
        915
      ],
      "upper-l": [
        150,
        45
      ],
      "upper-r": [
        850,
        45
      ],
      "mark-l": [
        350,
        95
      ],
      "mark-r": [
        650,
        95
      ],
      "cut-l": [
        235,
        510
      ],
      "cut-r": [
        765,
        510
      ],
      "lower-l": [
        350,
        835
      ],
      "lower-r": [
        650,
        835
      ],
      "hinge": [
        500,
        520
      ],
      "northwall": [
        500,
        90
      ],
      "southmark": [
        500,
        885
      ]
    }
  },
  "null-6-b": {
    "portrait": {
      "home-l": [
        520,
        25
      ],
      "home-r": [
        520,
        975
      ],
      "roof-l": [
        50,
        110
      ],
      "roof-r": [
        50,
        890
      ],
      "foot-l": [
        950,
        130
      ],
      "foot-r": [
        950,
        870
      ],
      "gate-l": [
        80,
        320
      ],
      "gate-r": [
        80,
        680
      ],
      "pivot-l": [
        510,
        300
      ],
      "pivot-r": [
        510,
        700
      ],
      "bank-l": [
        880,
        345
      ],
      "bank-r": [
        880,
        655
      ],
      "nearwell": [
        100,
        500
      ],
      "wall": [
        500,
        500
      ],
      "farwell": [
        870,
        500
      ]
    },
    "landscape": {
      "home-l": [
        25,
        520
      ],
      "home-r": [
        975,
        520
      ],
      "roof-l": [
        110,
        50
      ],
      "roof-r": [
        890,
        50
      ],
      "foot-l": [
        130,
        950
      ],
      "foot-r": [
        870,
        950
      ],
      "gate-l": [
        320,
        80
      ],
      "gate-r": [
        680,
        80
      ],
      "pivot-l": [
        300,
        510
      ],
      "pivot-r": [
        700,
        510
      ],
      "bank-l": [
        345,
        880
      ],
      "bank-r": [
        655,
        880
      ],
      "nearwell": [
        500,
        100
      ],
      "wall": [
        500,
        500
      ],
      "farwell": [
        500,
        870
      ]
    }
  },
  "null-6-c": {
    "portrait": {
      "home-l": [
        80,
        25
      ],
      "home-r": [
        80,
        975
      ],
      "root-l": [
        935,
        45
      ],
      "root-r": [
        935,
        955
      ],
      "forge-l": [
        485,
        100
      ],
      "forge-r": [
        485,
        900
      ],
      "north-l": [
        90,
        315
      ],
      "north-r": [
        90,
        685
      ],
      "middle-l": [
        475,
        340
      ],
      "middle-r": [
        475,
        660
      ],
      "south-l": [
        845,
        320
      ],
      "south-r": [
        845,
        680
      ],
      "aperture": [
        100,
        500
      ],
      "axis": [
        480,
        500
      ],
      "seal": [
        890,
        500
      ]
    },
    "landscape": {
      "home-l": [
        25,
        80
      ],
      "home-r": [
        975,
        80
      ],
      "root-l": [
        45,
        935
      ],
      "root-r": [
        955,
        935
      ],
      "forge-l": [
        100,
        485
      ],
      "forge-r": [
        900,
        485
      ],
      "north-l": [
        315,
        90
      ],
      "north-r": [
        685,
        90
      ],
      "middle-l": [
        340,
        475
      ],
      "middle-r": [
        660,
        475
      ],
      "south-l": [
        320,
        845
      ],
      "south-r": [
        680,
        845
      ],
      "aperture": [
        500,
        100
      ],
      "axis": [
        500,
        480
      ],
      "seal": [
        500,
        890
      ]
    }
  }
};
export const metadata={
  "exp-proto-circuit": {
    "kind": "circuit",
    "marked": [
      "key-north",
      "wall",
      "key-south"
    ],
    "note": "Three Relay marks, two mirrored economies, route choices via north/south cache, center reserve and relay links",
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "objective": "circuit"
  },
  "exp-proto-commit": {
    "kind": "commit",
    "marked": [
      "depot"
    ],
    "note": "Central Vault approached via two timed flanks and direct channels. Alternate supply via north/south branches.",
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "objective": "commit"
  },
  "exp-proto-final": {
    "kind": "hold",
    "note": "Hold Crown Bastion and the southern Relay simultaneously for thirty seconds; both friendly cores and three approaches remain useful.",
    "marked": [
      "crown",
      "south"
    ],
    "rivalDoctrines": {
      "copper": "expansion"
    },
    "objective": "hold"
  },
  "foundry-2-a": {
    "kind": "circuit",
    "marked": [
      "north-key",
      "bridge-key",
      "south-key"
    ],
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Reconnect disconnected production, then defend two distant Forge sites.",
    "objective": "circuit"
  },
  "foundry-2-b": {
    "kind": "hold",
    "marked": [
      "upper",
      "lower"
    ],
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Reconnect disconnected production, then defend two distant Forge sites.",
    "objective": "hold"
  },
  "foundry-3-a": {
    "kind": "commit",
    "marked": [
      "quench"
    ],
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Choose timed or protected commitment approaches, then attack a fortified off-axis front.",
    "objective": "commit"
  },
  "foundry-3-b": {
    "kind": "conquest",
    "rivalDoctrines": {
      "copper": "expansion"
    },
    "note": "Choose timed or protected commitment approaches, then attack a fortified off-axis front.",
    "objective": "conquest"
  },
  "foundry-4-a": {
    "kind": "circuit",
    "marked": [
      "rivet-a",
      "rivet-b",
      "rivet-c"
    ],
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Link three scoring Relays through alternative routes; hold the central reserve and isolated southern Bastion from separate approaches.",
    "objective": "circuit"
  },
  "foundry-4-b": {
    "kind": "hold",
    "marked": [
      "center",
      "lower"
    ],
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Link three scoring Relays through alternative routes; hold the central reserve and isolated southern Bastion from separate approaches.",
    "objective": "hold"
  },
  "foundry-5-a": {
    "kind": "commit",
    "marked": [
      "molten"
    ],
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Commit to an off-axis Vault while threatening the rival route; exploit or defend two roots.",
    "objective": "commit"
  },
  "foundry-5-b": {
    "kind": "conquest",
    "rivalDoctrines": {
      "copper": "expansion"
    },
    "note": "Commit to an off-axis Vault while threatening the rival route; exploit or defend two roots.",
    "objective": "conquest"
  },
  "foundry-6-a": {
    "kind": "circuit",
    "marked": [
      "key-a",
      "key-b",
      "key-c"
    ],
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Alternate timed Relay score pressure, stage a Vault commitment, then hold both fortified crowns.",
    "objective": "circuit"
  },
  "foundry-6-b": {
    "kind": "commit",
    "marked": [
      "charge"
    ],
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Alternate timed Relay score pressure, stage a Vault commitment, then hold both fortified crowns.",
    "objective": "commit"
  },
  "foundry-6-c": {
    "kind": "hold",
    "marked": [
      "crown-n",
      "crown-s"
    ],
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Alternate timed Relay score pressure, stage a Vault commitment, then hold both fortified crowns.",
    "objective": "hold"
  },
  "null-proto-ring": {
    "kind": "circuit",
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "fortification"
    },
    "note": "Three independent factions each start with one Core and inner Relay already connected; each neighboring border mark has two rival approaches. No hidden seat bonus.",
    "objective": "circuit"
  },
  "null-proto-quota": {
    "kind": "commit",
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Secure both independent Wells; direct timed northern route versus slower guarded southern route. Center junction helps supply but cannot shortcut the separate quota.",
    "objective": "commit"
  },
  "null-proto-hold": {
    "kind": "hold",
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Rival begins with Ridge Bastion and Bank Vault. Your isolated Forge can reconnect through Cut Relay; use either Core, contest the central Hinge, and hold Anchor and Mirror. This visible asymmetric scenario is identical across difficulty settings.",
    "objective": "hold"
  },
  "null-2-a": {
    "kind": "circuit",
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Rival starts with connected Cut Relay and contested Gate; your owned outer Relay begins cut and cannot score until reconnected. Race the shared Gate or cut the rival supply.",
    "objective": "circuit"
  },
  "null-2-b": {
    "kind": "commit",
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Both have a second Core and an isolated marked Vault; rival starts with central Pass and Cut. Reconnect your Vault for quota42 then claim the opposite; conquest remains alternate victory.",
    "objective": "commit"
  },
  "null-3-a": {
    "kind": "hold",
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "fortification"
    },
    "note": "Three independent empires begin with one connected Forge. Approach the center Vault via rival-facing Bastion or direct economy lane; contest the outer ring.",
    "objective": "hold"
  },
  "null-3-b": {
    "kind": "hold",
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Both begin with strong mirrored Cores. The Upper Relay and Lower Bastion lie on disconnected central routes; center cannot alone win.",
    "objective": "hold"
  },
  "null-4-a": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Two high-value Relays. Timed approaches alternate phase; rival controls north Forge, but the slower central Vault provides another staging choice.",
    "objective": "circuit"
  },
  "null-4-b": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Both Wells need equal paid quotas, north and south currents alternate and there is no central shortcut between scoring Vaults.",
    "objective": "commit"
  },
  "null-5-a": {
    "rivalDoctrines": {
      "copper": "expansion"
    },
    "note": "Two neutral outer Relays separated by central obstacle. Both sides start with mirrored roots; time your flanks or cut the opponent supply.",
    "objective": "circuit"
  },
  "null-5-b": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Rival begins with the northern Bastion and southern Relay; take Anchor and Well on separate routes, defend against central pressure.",
    "objective": "hold"
  },
  "null-6-a": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Your northern Relay starts isolated while rival has connected cut route. Reconnect or race the shared Hinge and southern mark; score requires real supply.",
    "objective": "circuit"
  },
  "null-6-b": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Two equal Vault quotas and alternately fast flanks; rival already controls lower reserve, deny reinforcement through central wall.",
    "objective": "commit"
  },
  "null-6-c": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Visible rival starts northern Bastion and southern Vault. Two friendly cores and central relay enable counterattack; hold both fortified Aperture and Seal.",
    "objective": "hold"
  }
};
export const itineraries=[
  {
    "id": "astral-foundry-proto",
    "name": "Keys of the Meridian",
    "fronts": [
      "exp-proto-circuit",
      "exp-proto-commit",
      "exp-proto-final"
    ],
    "lesson": "Score linked Relays, spend a real reserve, then take the decisive front.",
    "sector": "astral-foundry",
    "rankedSeed": 1
  },
  {
    "id": "foundry-dawn",
    "name": "Forging the Dawn",
    "fronts": [
      "foundry-2-a",
      "foundry-2-b"
    ],
    "lesson": "Reconnect disconnected production, then defend two distant Forge sites.",
    "sector": "astral-foundry",
    "rankedSeed": 1
  },
  {
    "id": "foundry-quench",
    "name": "The Quenchline",
    "fronts": [
      "foundry-3-a",
      "foundry-3-b"
    ],
    "lesson": "Choose timed or protected commitment approaches, then attack a fortified off-axis front.",
    "sector": "astral-foundry",
    "rankedSeed": 1
  },
  {
    "id": "foundry-rivets",
    "name": "Rivets of the Stars",
    "fronts": [
      "foundry-4-a",
      "foundry-4-b"
    ],
    "lesson": "Link three scoring Relays through alternative routes; hold the central reserve and isolated southern Bastion from separate approaches.",
    "sector": "astral-foundry",
    "rankedSeed": 1
  },
  {
    "id": "foundry-smithy",
    "name": "The Split Anvil",
    "fronts": [
      "foundry-5-a",
      "foundry-5-b"
    ],
    "lesson": "Commit to an off-axis Vault while threatening the rival route; exploit or defend two roots.",
    "sector": "astral-foundry",
    "rankedSeed": 1
  },
  {
    "id": "foundry-unbound",
    "name": "The Forge Unbound",
    "fronts": [
      "foundry-6-a",
      "foundry-6-b",
      "foundry-6-c"
    ],
    "lesson": "Alternate timed Relay score pressure, stage a Vault commitment, then hold both fortified crowns.",
    "sector": "astral-foundry",
    "rankedSeed": 1
  },
  {
    "id": "null-meridian-proto",
    "name": "The Silent Crossing",
    "fronts": [
      "null-proto-ring",
      "null-proto-quota",
      "null-proto-hold"
    ],
    "sector": "null-meridian",
    "rankedSeed": 640437848
  },
  {
    "id": "null-dead-relay",
    "name": "Dead Signal",
    "fronts": [
      "null-2-a",
      "null-2-b"
    ],
    "sector": "null-meridian",
    "rankedSeed": 1
  },
  {
    "id": "null-parallax",
    "name": "Broken Parallax",
    "fronts": [
      "null-3-a",
      "null-3-b"
    ],
    "sector": "null-meridian",
    "rankedSeed": 1
  },
  {
    "id": "null-cold-current",
    "name": "The Cold Current",
    "fronts": [
      "null-4-a",
      "null-4-b"
    ],
    "sector": "null-meridian",
    "rankedSeed": 1
  },
  {
    "id": "null-refraction",
    "name": "Refraction",
    "fronts": [
      "null-5-a",
      "null-5-b"
    ],
    "sector": "null-meridian",
    "rankedSeed": 1
  },
  {
    "id": "null-aperture",
    "name": "Abyssal Aperture",
    "fronts": [
      "null-6-a",
      "null-6-b",
      "null-6-c"
    ],
    "sector": "null-meridian",
    "rankedSeed": 1
  }
];
export const labels={
  "exp-proto-circuit": {
    "home": "Home",
    "rhome": "Rhome",
    "uplink": "Uplink",
    "ruplink": "Ruplink",
    "key-north": "Key North",
    "lowlink": "Lowlink",
    "rlowlink": "Rlowlink",
    "key-south": "Key South",
    "vault": "Vault",
    "rvault": "Rvault",
    "wall": "Wall",
    "north-cache": "North Cache",
    "rnorth-cache": "Rnorth Cache",
    "south-cache": "South Cache",
    "rsouth-cache": "Rsouth Cache"
  },
  "exp-proto-commit": {
    "home": "Home",
    "rhome": "Rhome",
    "launch": "Launch",
    "rlaunch": "Rlaunch",
    "lastdock": "Lastdock",
    "rlastdock": "Rlastdock",
    "drift": "Drift",
    "rdrift": "Rdrift",
    "north": "North",
    "channel": "Channel",
    "rchannel": "Rchannel",
    "depot": "Depot",
    "shoal": "Shoal",
    "rshoal": "Rshoal",
    "south": "South"
  },
  "exp-proto-final": {
    "home": "Home",
    "rhome": "Rhome",
    "root": "Root",
    "rroot": "Rroot",
    "link": "Link",
    "rlink": "Rlink",
    "nforge": "Nforge",
    "rnforge": "Rnforge",
    "north": "North",
    "vault": "Vault",
    "rvault": "Rvault",
    "crown": "Crown",
    "sforge": "Sforge",
    "rsforge": "Rsforge",
    "south": "South"
  },
  "foundry-2-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "join-l": "Aster Join",
    "join-r": "Vesper Join",
    "northstep-l": "Aster Northstep",
    "northstep-r": "Vesper Northstep",
    "southstep-l": "Aster Southstep",
    "southstep-r": "Vesper Southstep",
    "north-key": "North Key",
    "bridge-key": "Bridge Key",
    "south-key": "South Key"
  },
  "foundry-2-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "roof-l": "Aster Roof",
    "roof-r": "Vesper Roof",
    "basin-l": "Aster Basin",
    "basin-r": "Vesper Basin",
    "keep-l": "Aster Keep",
    "keep-r": "Vesper Keep",
    "nforge-l": "Aster Nforge",
    "nforge-r": "Vesper Nforge",
    "sforge-l": "Aster Sforge",
    "sforge-r": "Vesper Sforge",
    "upper": "Upper",
    "anvil": "Anvil",
    "lower": "Lower"
  },
  "foundry-3-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "reservoir-l": "Aster Reservoir",
    "reservoir-r": "Vesper Reservoir",
    "field-l": "Aster Field",
    "field-r": "Vesper Field",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "current-l": "Aster Current",
    "current-r": "Vesper Current",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "upper": "Upper",
    "quench": "Quench",
    "lower": "Lower"
  },
  "foundry-3-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "gate-l": "Aster Gate",
    "gate-r": "Vesper Gate",
    "lower-l": "Aster Lower",
    "lower-r": "Vesper Lower",
    "hammer": "Hammer",
    "shaft": "Shaft",
    "foot": "Foot"
  },
  "foundry-4-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "top-l": "Aster Top",
    "top-r": "Vesper Top",
    "bottom-l": "Aster Bottom",
    "bottom-r": "Vesper Bottom",
    "roof-l": "Aster Roof",
    "roof-r": "Vesper Roof",
    "bank-l": "Aster Bank",
    "bank-r": "Vesper Bank",
    "foot-l": "Aster Foot",
    "foot-r": "Vesper Foot",
    "rivet-a": "Rivet A",
    "rivet-b": "Rivet B",
    "rivet-c": "Rivet C"
  },
  "foundry-4-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "roof-l": "Aster Roof",
    "roof-r": "Vesper Roof",
    "foot-l": "Aster Foot",
    "foot-r": "Vesper Foot",
    "arch-l": "Aster Arch",
    "arch-r": "Vesper Arch",
    "mold-l": "Aster Mold",
    "mold-r": "Vesper Mold",
    "ledge-l": "Aster Ledge",
    "ledge-r": "Vesper Ledge",
    "upper": "Upper",
    "center": "Center",
    "lower": "Lower"
  },
  "foundry-5-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "gate-l": "Aster Gate",
    "gate-r": "Vesper Gate",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "top-l": "Aster Top",
    "top-r": "Vesper Top",
    "bridge-l": "Aster Bridge",
    "bridge-r": "Vesper Bridge",
    "reserve-l": "Aster Reserve",
    "reserve-r": "Vesper Reserve",
    "north": "North",
    "wall": "Wall",
    "molten": "Molten"
  },
  "foundry-5-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "relay-l": "Aster Relay",
    "relay-r": "Vesper Relay",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "keep-l": "Aster Keep",
    "keep-r": "Vesper Keep",
    "vault-l": "Aster Vault",
    "vault-r": "Vesper Vault",
    "north": "North",
    "smithy": "Smithy",
    "south": "South"
  },
  "foundry-6-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "reserve-l": "Aster Reserve",
    "reserve-r": "Vesper Reserve",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "wall-l": "Aster Wall",
    "wall-r": "Vesper Wall",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "key-a": "Key A",
    "key-b": "Key B",
    "key-c": "Key C"
  },
  "foundry-6-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "vault-l": "Aster Vault",
    "vault-r": "Vesper Vault",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "bridge-l": "Aster Bridge",
    "bridge-r": "Vesper Bridge",
    "keep-l": "Aster Keep",
    "keep-r": "Vesper Keep",
    "heat": "Heat",
    "charge": "Charge",
    "shield": "Shield"
  },
  "foundry-6-c": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "reserve-l": "Aster Reserve",
    "reserve-r": "Vesper Reserve",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "crown-n": "Crown N",
    "crown-mid": "Crown Mid",
    "crown-s": "Crown S"
  },
  "null-proto-ring": {
    "home-0": "Aster Home",
    "forge-0": "Aster Forge",
    "keep-0": "Aster Keep",
    "bridge-0": "Aster Bridge",
    "mark-0": "Aster Mark",
    "home-1": "Lyra Home",
    "forge-1": "Lyra Forge",
    "keep-1": "Lyra Keep",
    "bridge-1": "Lyra Bridge",
    "mark-1": "Lyra Mark",
    "home-2": "Vesper Home",
    "forge-2": "Vesper Forge",
    "keep-2": "Vesper Keep",
    "bridge-2": "Vesper Bridge",
    "mark-2": "Vesper Mark"
  },
  "null-proto-quota": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "pool-l": "Aster Pool",
    "pool-r": "Vesper Pool",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "route-l": "Aster Route",
    "route-r": "Vesper Route",
    "wall-l": "Aster Wall",
    "wall-r": "Vesper Wall",
    "pivot-l": "Aster Pivot",
    "pivot-r": "Vesper Pivot",
    "well-north": "Well North",
    "well-south": "Well South",
    "junction": "Junction"
  },
  "null-proto-hold": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "spare-l": "Aster Spare",
    "spare-r": "Vesper Spare",
    "upper-l": "Aster Upper",
    "upper-r": "Vesper Upper",
    "cut-l": "Aster Cut",
    "cut-r": "Vesper Cut",
    "ridge-l": "Aster Ridge",
    "ridge-r": "Vesper Ridge",
    "bank-l": "Aster Bank",
    "bank-r": "Vesper Bank",
    "anchor": "Anchor",
    "hinge": "Hinge",
    "mirror": "Mirror"
  },
  "null-2-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "ruin-l": "Aster Ruin",
    "ruin-r": "Vesper Ruin",
    "cut-l": "Aster Cut",
    "cut-r": "Vesper Cut",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "bank-l": "Aster Bank",
    "bank-r": "Vesper Bank",
    "gate": "Gate",
    "star": "Star",
    "reserve": "Reserve"
  },
  "null-2-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "reserve-l": "Aster Reserve",
    "reserve-r": "Vesper Reserve",
    "cut-l": "Aster Cut",
    "cut-r": "Vesper Cut",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "bank-l": "Aster Bank",
    "bank-r": "Vesper Bank",
    "pass": "Pass",
    "northwall": "Northwall",
    "lower": "Lower"
  },
  "null-3-a": {
    "home-0": "Aster Home",
    "forge-0": "Aster Forge",
    "gate-0": "Aster Gate",
    "lens-0": "Aster Lens",
    "home-1": "Lyra Home",
    "forge-1": "Lyra Forge",
    "gate-1": "Lyra Gate",
    "lens-1": "Lyra Lens",
    "home-2": "Vesper Home",
    "forge-2": "Vesper Forge",
    "gate-2": "Vesper Gate",
    "lens-2": "Vesper Lens",
    "parallax": "Parallax"
  },
  "null-3-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "roof-l": "Aster Roof",
    "roof-r": "Vesper Roof",
    "arch-l": "Aster Arch",
    "arch-r": "Vesper Arch",
    "mid-l": "Aster Mid",
    "mid-r": "Vesper Mid",
    "foot-l": "Aster Foot",
    "foot-r": "Vesper Foot",
    "upper": "Upper",
    "barricade": "Barricade",
    "lower": "Lower"
  },
  "null-4-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "bank-l": "Aster Bank",
    "bank-r": "Vesper Bank",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "wall-l": "Aster Wall",
    "wall-r": "Vesper Wall",
    "polar": "Polar",
    "equator": "Equator",
    "wake": "Wake"
  },
  "null-4-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "relay-l": "Aster Relay",
    "relay-r": "Vesper Relay",
    "keep-l": "Aster Keep",
    "keep-r": "Vesper Keep",
    "staging-l": "Aster Staging",
    "staging-r": "Vesper Staging",
    "coldwell": "Coldwell",
    "icewall": "Icewall",
    "siltwell": "Siltwell"
  },
  "null-5-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "spare-l": "Aster Spare",
    "spare-r": "Vesper Spare",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "cut-l": "Aster Cut",
    "cut-r": "Vesper Cut",
    "upper-l": "Aster Upper",
    "upper-r": "Vesper Upper",
    "lower-l": "Aster Lower",
    "lower-r": "Vesper Lower",
    "lens": "Lens",
    "rift": "Rift",
    "wake": "Wake"
  },
  "null-5-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "vault-l": "Aster Vault",
    "vault-r": "Vesper Vault",
    "cut-l": "Aster Cut",
    "cut-r": "Vesper Cut",
    "ncap-l": "Aster Ncap",
    "ncap-r": "Vesper Ncap",
    "scap-l": "Aster Scap",
    "scap-r": "Vesper Scap",
    "anchor": "Anchor",
    "bridge": "Bridge",
    "well": "Well"
  },
  "null-6-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "upper-l": "Aster Upper",
    "upper-r": "Vesper Upper",
    "mark-l": "Aster Mark",
    "mark-r": "Vesper Mark",
    "cut-l": "Aster Cut",
    "cut-r": "Vesper Cut",
    "lower-l": "Aster Lower",
    "lower-r": "Vesper Lower",
    "hinge": "Hinge",
    "northwall": "Northwall",
    "southmark": "Southmark"
  },
  "null-6-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "roof-l": "Aster Roof",
    "roof-r": "Vesper Roof",
    "foot-l": "Aster Foot",
    "foot-r": "Vesper Foot",
    "gate-l": "Aster Gate",
    "gate-r": "Vesper Gate",
    "pivot-l": "Aster Pivot",
    "pivot-r": "Vesper Pivot",
    "bank-l": "Aster Bank",
    "bank-r": "Vesper Bank",
    "nearwell": "Nearwell",
    "wall": "Wall",
    "farwell": "Farwell"
  },
  "null-6-c": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "middle-l": "Aster Middle",
    "middle-r": "Vesper Middle",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "aperture": "Aperture",
    "axis": "Axis",
    "seal": "Seal"
  }
};
