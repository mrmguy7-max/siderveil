// Exact authored sector data; no executable rules or external references.
export const maps=[
  {
    "id": "sovereign-proto-circuit",
    "title": "The Parliament of Stars",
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
        "units": 29
      },
      {
        "id": "gate-0",
        "type": "bastion",
        "x": 250,
        "y": 165,
        "owner": null,
        "units": 16
      },
      {
        "id": "forge-0",
        "type": "forge",
        "x": 750,
        "y": 165,
        "owner": null,
        "units": 12
      },
      {
        "id": "seal-0",
        "type": "relay",
        "x": 500,
        "y": 330,
        "owner": "teal",
        "units": 14
      },
      {
        "id": "home-1",
        "type": "core",
        "x": 907,
        "y": 735,
        "owner": "copper",
        "units": 29
      },
      {
        "id": "gate-1",
        "type": "bastion",
        "x": 915,
        "y": 451,
        "owner": null,
        "units": 16
      },
      {
        "id": "forge-1",
        "type": "forge",
        "x": 665,
        "y": 884,
        "owner": null,
        "units": 12
      },
      {
        "id": "seal-1",
        "type": "relay",
        "x": 647,
        "y": 585,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "home-2",
        "type": "core",
        "x": 93,
        "y": 735,
        "owner": "violet",
        "units": 29
      },
      {
        "id": "gate-2",
        "type": "bastion",
        "x": 335,
        "y": 884,
        "owner": null,
        "units": 16
      },
      {
        "id": "forge-2",
        "type": "forge",
        "x": 85,
        "y": 451,
        "owner": null,
        "units": 12
      },
      {
        "id": "seal-2",
        "type": "relay",
        "x": 353,
        "y": 585,
        "owner": "violet",
        "units": 14
      },
      {
        "id": "forum",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 30
      }
    ],
    "edges": [
      {
        "id": "gate-0-home-0",
        "from": "home-0",
        "to": "gate-0",
        "ticks": 76
      },
      {
        "id": "gate-0-seal-0",
        "from": "gate-0",
        "to": "seal-0",
        "ticks": 79
      },
      {
        "id": "forge-0-home-0",
        "from": "home-0",
        "to": "forge-0",
        "ticks": 82
      },
      {
        "id": "forge-0-seal-0",
        "from": "forge-0",
        "to": "seal-0",
        "ticks": 83
      },
      {
        "id": "forge-0-gate-1",
        "from": "forge-0",
        "to": "gate-1",
        "ticks": 95
      },
      {
        "id": "forum-seal-0",
        "from": "seal-0",
        "to": "forum",
        "ticks": 88
      },
      {
        "id": "gate-1-home-1",
        "from": "home-1",
        "to": "gate-1",
        "ticks": 76
      },
      {
        "id": "gate-1-seal-1",
        "from": "gate-1",
        "to": "seal-1",
        "ticks": 79
      },
      {
        "id": "forge-1-home-1",
        "from": "home-1",
        "to": "forge-1",
        "ticks": 82
      },
      {
        "id": "forge-1-seal-1",
        "from": "forge-1",
        "to": "seal-1",
        "ticks": 83
      },
      {
        "id": "forge-1-gate-2",
        "from": "forge-1",
        "to": "gate-2",
        "ticks": 95
      },
      {
        "id": "forum-seal-1",
        "from": "seal-1",
        "to": "forum",
        "ticks": 88
      },
      {
        "id": "gate-2-home-2",
        "from": "home-2",
        "to": "gate-2",
        "ticks": 76
      },
      {
        "id": "gate-2-seal-2",
        "from": "gate-2",
        "to": "seal-2",
        "ticks": 79
      },
      {
        "id": "forge-2-home-2",
        "from": "home-2",
        "to": "forge-2",
        "ticks": 82
      },
      {
        "id": "forge-2-seal-2",
        "from": "forge-2",
        "to": "seal-2",
        "ticks": 83
      },
      {
        "id": "forge-2-gate-0",
        "from": "forge-2",
        "to": "gate-0",
        "ticks": 95
      },
      {
        "id": "forum-seal-2",
        "from": "seal-2",
        "to": "forum",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "seal-0",
        "seal-1",
        "seal-2"
      ],
      "scoreGoal": 140,
      "periodTicks": 20
    }
  },
  {
    "id": "sovereign-proto-quota",
    "title": "The Crown Treasury",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 20,
        "y": 500,
        "owner": "teal",
        "units": 27
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 980,
        "y": 500,
        "owner": "copper",
        "units": 27
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 100,
        "y": 935,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 900,
        "y": 935,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 145,
        "y": 50,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 855,
        "y": 50,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 345,
        "y": 95,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 655,
        "y": 95,
        "owner": null,
        "units": 16
      },
      {
        "id": "gate-l",
        "type": "bastion",
        "x": 270,
        "y": 500,
        "owner": null,
        "units": 22
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 730,
        "y": 500,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "reserve-l",
        "type": "vault",
        "x": 350,
        "y": 855,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 650,
        "y": 855,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "crown-a",
        "type": "vault",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 42
      },
      {
        "id": "crown-wall",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 38
      },
      {
        "id": "crown-b",
        "type": "vault",
        "x": 500,
        "y": 900,
        "owner": null,
        "units": 42
      }
    ],
    "edges": [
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
        "id": "home-l-root-l",
        "from": "home-l",
        "to": "root-l",
        "ticks": 85
      },
      {
        "id": "home-r-root-r",
        "from": "home-r",
        "to": "root-r",
        "ticks": 85
      },
      {
        "id": "gate-l-home-l",
        "from": "home-l",
        "to": "gate-l",
        "ticks": 83
      },
      {
        "id": "gate-r-home-r",
        "from": "home-r",
        "to": "gate-r",
        "ticks": 83
      },
      {
        "id": "forge-l-north-l",
        "from": "forge-l",
        "to": "north-l",
        "ticks": 85
      },
      {
        "id": "forge-r-north-r",
        "from": "forge-r",
        "to": "north-r",
        "ticks": 85
      },
      {
        "id": "crown-a-north-l",
        "from": "north-l",
        "to": "crown-a",
        "ticks": 102,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "crown-a-north-r",
        "from": "north-r",
        "to": "crown-a",
        "ticks": 102,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "crown-wall-gate-l",
        "from": "gate-l",
        "to": "crown-wall",
        "ticks": 86
      },
      {
        "id": "crown-wall-gate-r",
        "from": "gate-r",
        "to": "crown-wall",
        "ticks": 86
      },
      {
        "id": "reserve-l-root-l",
        "from": "root-l",
        "to": "reserve-l",
        "ticks": 83
      },
      {
        "id": "reserve-r-root-r",
        "from": "root-r",
        "to": "reserve-r",
        "ticks": 83
      },
      {
        "id": "crown-b-reserve-l",
        "from": "reserve-l",
        "to": "crown-b",
        "ticks": 102,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 45
        }
      },
      {
        "id": "crown-b-reserve-r",
        "from": "reserve-r",
        "to": "crown-b",
        "ticks": 102,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 45
        }
      },
      {
        "id": "gate-l-north-l",
        "from": "north-l",
        "to": "gate-l",
        "ticks": 85
      },
      {
        "id": "gate-r-north-r",
        "from": "north-r",
        "to": "gate-r",
        "ticks": 85
      },
      {
        "id": "gate-l-reserve-l",
        "from": "reserve-l",
        "to": "gate-l",
        "ticks": 84
      },
      {
        "id": "gate-r-reserve-r",
        "from": "reserve-r",
        "to": "gate-r",
        "ticks": 84
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "crown-a",
        "crown-b"
      ],
      "scoreGoal": 100,
      "minGarrison": 14,
      "siteGoals": {
        "crown-a": 50,
        "crown-b": 50
      }
    }
  },
  {
    "id": "sovereign-proto-hold",
    "title": "The Final Alignment",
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
        "units": 31
      },
      {
        "id": "forge-0",
        "type": "forge",
        "x": 250,
        "y": 165,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "keep-0",
        "type": "bastion",
        "x": 750,
        "y": 165,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "bridge-0",
        "type": "relay",
        "x": 500,
        "y": 325,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "seal-0",
        "type": "relay",
        "x": 855,
        "y": 420,
        "owner": null,
        "units": 30
      },
      {
        "id": "home-1",
        "type": "core",
        "x": 907,
        "y": 735,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "forge-1",
        "type": "forge",
        "x": 915,
        "y": 451,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "keep-1",
        "type": "bastion",
        "x": 665,
        "y": 884,
        "owner": null,
        "units": 17
      },
      {
        "id": "bridge-1",
        "type": "relay",
        "x": 652,
        "y": 588,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "seal-1",
        "type": "relay",
        "x": 392,
        "y": 847,
        "owner": null,
        "units": 30
      },
      {
        "id": "home-2",
        "type": "core",
        "x": 93,
        "y": 735,
        "owner": "violet",
        "units": 31
      },
      {
        "id": "forge-2",
        "type": "forge",
        "x": 335,
        "y": 884,
        "owner": "violet",
        "units": 9
      },
      {
        "id": "keep-2",
        "type": "bastion",
        "x": 85,
        "y": 451,
        "owner": null,
        "units": 17
      },
      {
        "id": "bridge-2",
        "type": "relay",
        "x": 348,
        "y": 588,
        "owner": "violet",
        "units": 10
      },
      {
        "id": "seal-2",
        "type": "relay",
        "x": 253,
        "y": 233,
        "owner": null,
        "units": 24
      },
      {
        "id": "throne",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 37
      }
    ],
    "edges": [
      {
        "id": "forge-0-home-0",
        "from": "home-0",
        "to": "forge-0",
        "ticks": 74
      },
      {
        "id": "home-0-keep-0",
        "from": "home-0",
        "to": "keep-0",
        "ticks": 80
      },
      {
        "id": "bridge-0-home-0",
        "from": "home-0",
        "to": "bridge-0",
        "ticks": 85
      },
      {
        "id": "keep-0-seal-0",
        "from": "keep-0",
        "to": "seal-0",
        "ticks": 90
      },
      {
        "id": "forge-1-seal-0",
        "from": "seal-0",
        "to": "forge-1",
        "ticks": 90
      },
      {
        "id": "bridge-1-seal-0",
        "from": "seal-0",
        "to": "bridge-1",
        "ticks": 95
      },
      {
        "id": "forge-1-home-1",
        "from": "home-1",
        "to": "forge-1",
        "ticks": 74
      },
      {
        "id": "home-1-keep-1",
        "from": "home-1",
        "to": "keep-1",
        "ticks": 80
      },
      {
        "id": "bridge-1-home-1",
        "from": "home-1",
        "to": "bridge-1",
        "ticks": 85
      },
      {
        "id": "keep-1-seal-1",
        "from": "keep-1",
        "to": "seal-1",
        "ticks": 90
      },
      {
        "id": "forge-2-seal-1",
        "from": "seal-1",
        "to": "forge-2",
        "ticks": 90
      },
      {
        "id": "bridge-2-seal-1",
        "from": "seal-1",
        "to": "bridge-2",
        "ticks": 95
      },
      {
        "id": "forge-2-home-2",
        "from": "home-2",
        "to": "forge-2",
        "ticks": 74
      },
      {
        "id": "home-2-keep-2",
        "from": "home-2",
        "to": "keep-2",
        "ticks": 80
      },
      {
        "id": "bridge-2-home-2",
        "from": "home-2",
        "to": "bridge-2",
        "ticks": 85
      },
      {
        "id": "keep-2-seal-2",
        "from": "keep-2",
        "to": "seal-2",
        "ticks": 90
      },
      {
        "id": "forge-0-seal-2",
        "from": "seal-2",
        "to": "forge-0",
        "ticks": 90
      },
      {
        "id": "bridge-0-seal-2",
        "from": "seal-2",
        "to": "bridge-0",
        "ticks": 95
      },
      {
        "id": "bridge-0-throne",
        "from": "bridge-0",
        "to": "throne",
        "ticks": 104
      },
      {
        "id": "bridge-1-throne",
        "from": "bridge-1",
        "to": "throne",
        "ticks": 90
      },
      {
        "id": "bridge-2-throne",
        "from": "bridge-2",
        "to": "throne",
        "ticks": 90
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "throne"
      ],
      "ticks": 600
    }
  },
  {
    "id": "sovereign-2-a",
    "title": "The Shattered Diadem",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "spire",
        "type": "core",
        "x": 20,
        "y": 120,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "root",
        "type": "core",
        "x": 75,
        "y": 900,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "forge",
        "type": "forge",
        "x": 225,
        "y": 100,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "lower",
        "type": "vault",
        "x": 260,
        "y": 900,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "signal",
        "type": "relay",
        "x": 170,
        "y": 500,
        "owner": null,
        "units": 13
      },
      {
        "id": "north-crest",
        "type": "relay",
        "x": 440,
        "y": 90,
        "owner": null,
        "units": 25
      },
      {
        "id": "middle-wall",
        "type": "bastion",
        "x": 510,
        "y": 500,
        "owner": null,
        "units": 24
      },
      {
        "id": "south-crest",
        "type": "relay",
        "x": 535,
        "y": 900,
        "owner": null,
        "units": 23
      },
      {
        "id": "rival",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "upper-fort",
        "type": "bastion",
        "x": 730,
        "y": 100,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "west-relay",
        "type": "relay",
        "x": 740,
        "y": 510,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "south-forge",
        "type": "forge",
        "x": 745,
        "y": 925,
        "owner": "copper",
        "units": 9
      }
    ],
    "edges": [
      {
        "id": "forge-spire",
        "from": "spire",
        "to": "forge",
        "ticks": 70
      },
      {
        "id": "signal-spire",
        "from": "spire",
        "to": "signal",
        "ticks": 84
      },
      {
        "id": "lower-root",
        "from": "root",
        "to": "lower",
        "ticks": 71
      },
      {
        "id": "root-signal",
        "from": "root",
        "to": "signal",
        "ticks": 90
      },
      {
        "id": "forge-north-crest",
        "from": "forge",
        "to": "north-crest",
        "ticks": 88,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 43
        }
      },
      {
        "id": "middle-wall-signal",
        "from": "signal",
        "to": "middle-wall",
        "ticks": 91
      },
      {
        "id": "lower-south-crest",
        "from": "lower",
        "to": "south-crest",
        "ticks": 90
      },
      {
        "id": "lower-signal",
        "from": "signal",
        "to": "lower",
        "ticks": 88
      },
      {
        "id": "rival-upper-fort",
        "from": "rival",
        "to": "upper-fort",
        "ticks": 91
      },
      {
        "id": "rival-west-relay",
        "from": "rival",
        "to": "west-relay",
        "ticks": 56
      },
      {
        "id": "rival-south-forge",
        "from": "rival",
        "to": "south-forge",
        "ticks": 89
      },
      {
        "id": "north-crest-upper-fort",
        "from": "upper-fort",
        "to": "north-crest",
        "ticks": 82
      },
      {
        "id": "middle-wall-west-relay",
        "from": "west-relay",
        "to": "middle-wall",
        "ticks": 72
      },
      {
        "id": "south-crest-south-forge",
        "from": "south-forge",
        "to": "south-crest",
        "ticks": 85
      },
      {
        "id": "upper-fort-west-relay",
        "from": "upper-fort",
        "to": "west-relay",
        "ticks": 82
      },
      {
        "id": "south-forge-west-relay",
        "from": "south-forge",
        "to": "west-relay",
        "ticks": 89
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "north-crest",
        "south-crest"
      ],
      "scoreGoal": 130,
      "periodTicks": 20
    }
  },
  {
    "id": "sovereign-2-b",
    "title": "The Split Treasury",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "core-a",
        "type": "core",
        "x": 20,
        "y": 500,
        "owner": "teal",
        "units": 27
      },
      {
        "id": "forge-a",
        "type": "forge",
        "x": 150,
        "y": 55,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "root-a",
        "type": "core",
        "x": 125,
        "y": 935,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "gate-a",
        "type": "relay",
        "x": 320,
        "y": 120,
        "owner": null,
        "units": 18
      },
      {
        "id": "wall-a",
        "type": "bastion",
        "x": 270,
        "y": 500,
        "owner": null,
        "units": 22
      },
      {
        "id": "store-a",
        "type": "vault",
        "x": 340,
        "y": 865,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "tax-n",
        "type": "vault",
        "x": 520,
        "y": 95,
        "owner": null,
        "units": 35
      },
      {
        "id": "spire",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 26
      },
      {
        "id": "tax-s",
        "type": "vault",
        "x": 510,
        "y": 925,
        "owner": null,
        "units": 39
      },
      {
        "id": "core-b",
        "type": "core",
        "x": 980,
        "y": 80,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "root-b",
        "type": "core",
        "x": 955,
        "y": 930,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-b",
        "type": "forge",
        "x": 765,
        "y": 100,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "wall-b",
        "type": "bastion",
        "x": 760,
        "y": 510,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "store-b",
        "type": "vault",
        "x": 745,
        "y": 890,
        "owner": "copper",
        "units": 11
      }
    ],
    "edges": [
      {
        "id": "core-a-forge-a",
        "from": "core-a",
        "to": "forge-a",
        "ticks": 79
      },
      {
        "id": "core-a-wall-a",
        "from": "core-a",
        "to": "wall-a",
        "ticks": 80
      },
      {
        "id": "root-a-store-a",
        "from": "root-a",
        "to": "store-a",
        "ticks": 68
      },
      {
        "id": "forge-a-gate-a",
        "from": "forge-a",
        "to": "gate-a",
        "ticks": 75
      },
      {
        "id": "gate-a-tax-n",
        "from": "gate-a",
        "to": "tax-n",
        "ticks": 91
      },
      {
        "id": "spire-wall-a",
        "from": "wall-a",
        "to": "spire",
        "ticks": 89
      },
      {
        "id": "store-a-tax-s",
        "from": "store-a",
        "to": "tax-s",
        "ticks": 105,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 42
        }
      },
      {
        "id": "store-a-wall-a",
        "from": "wall-a",
        "to": "store-a",
        "ticks": 90
      },
      {
        "id": "gate-a-wall-a",
        "from": "gate-a",
        "to": "wall-a",
        "ticks": 87
      },
      {
        "id": "core-b-forge-b",
        "from": "core-b",
        "to": "forge-b",
        "ticks": 71
      },
      {
        "id": "root-b-store-b",
        "from": "root-b",
        "to": "store-b",
        "ticks": 76
      },
      {
        "id": "forge-b-tax-n",
        "from": "forge-b",
        "to": "tax-n",
        "ticks": 92,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 44
        }
      },
      {
        "id": "forge-b-wall-b",
        "from": "forge-b",
        "to": "wall-b",
        "ticks": 85
      },
      {
        "id": "spire-wall-b",
        "from": "wall-b",
        "to": "spire",
        "ticks": 88
      },
      {
        "id": "store-b-wall-b",
        "from": "wall-b",
        "to": "store-b",
        "ticks": 75
      },
      {
        "id": "store-b-tax-s",
        "from": "store-b",
        "to": "tax-s",
        "ticks": 82
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "tax-n",
        "tax-s"
      ],
      "scoreGoal": 100,
      "minGarrison": 13,
      "siteGoals": {
        "tax-n": 48,
        "tax-s": 52
      }
    }
  },
  {
    "id": "sovereign-3-a",
    "title": "The Broken Sceptre",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "base",
        "type": "core",
        "x": 20,
        "y": 470,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "haven",
        "type": "core",
        "x": 75,
        "y": 940,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "wing",
        "type": "forge",
        "x": 205,
        "y": 80,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "low",
        "type": "vault",
        "x": 250,
        "y": 920,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "lock",
        "type": "bastion",
        "x": 285,
        "y": 480,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "crown",
        "type": "bastion",
        "x": 490,
        "y": 130,
        "owner": null,
        "units": 30
      },
      {
        "id": "sceptre",
        "type": "relay",
        "x": 515,
        "y": 510,
        "owner": null,
        "units": 22
      },
      {
        "id": "reserve",
        "type": "vault",
        "x": 485,
        "y": 930,
        "owner": null,
        "units": 20
      },
      {
        "id": "rival",
        "type": "core",
        "x": 970,
        "y": 120,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "rival-haven",
        "type": "core",
        "x": 960,
        "y": 900,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "east-wall",
        "type": "bastion",
        "x": 720,
        "y": 100,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "east-lock",
        "type": "relay",
        "x": 760,
        "y": 500,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "east-forge",
        "type": "forge",
        "x": 740,
        "y": 915,
        "owner": "copper",
        "units": 10
      }
    ],
    "edges": [
      {
        "id": "base-wing",
        "from": "base",
        "to": "wing",
        "ticks": 77
      },
      {
        "id": "base-lock",
        "from": "base",
        "to": "lock",
        "ticks": 80
      },
      {
        "id": "haven-low",
        "from": "haven",
        "to": "low",
        "ticks": 66
      },
      {
        "id": "crown-wing",
        "from": "wing",
        "to": "crown",
        "ticks": 91,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "lock-sceptre",
        "from": "lock",
        "to": "sceptre",
        "ticks": 78
      },
      {
        "id": "low-reserve",
        "from": "low",
        "to": "reserve",
        "ticks": 90
      },
      {
        "id": "lock-wing",
        "from": "wing",
        "to": "lock",
        "ticks": 90
      },
      {
        "id": "lock-low",
        "from": "lock",
        "to": "low",
        "ticks": 90
      },
      {
        "id": "east-wall-rival",
        "from": "rival",
        "to": "east-wall",
        "ticks": 64
      },
      {
        "id": "east-forge-rival-haven",
        "from": "rival-haven",
        "to": "east-forge",
        "ticks": 68
      },
      {
        "id": "crown-east-wall",
        "from": "east-wall",
        "to": "crown",
        "ticks": 87
      },
      {
        "id": "east-lock-sceptre",
        "from": "east-lock",
        "to": "sceptre",
        "ticks": 79
      },
      {
        "id": "east-forge-reserve",
        "from": "east-forge",
        "to": "reserve",
        "ticks": 94
      },
      {
        "id": "east-lock-east-wall",
        "from": "east-wall",
        "to": "east-lock",
        "ticks": 88
      },
      {
        "id": "east-forge-east-lock",
        "from": "east-lock",
        "to": "east-forge",
        "ticks": 83
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "crown",
        "sceptre"
      ],
      "ticks": 500
    }
  },
  {
    "id": "sovereign-3-b",
    "title": "The Empty Republic",
    "player": "teal",
    "factions": [
      "teal",
      "copper",
      "violet"
    ],
    "nodes": [
      {
        "id": "home",
        "type": "core",
        "x": 25,
        "y": 500,
        "owner": "teal",
        "units": 32
      },
      {
        "id": "upper",
        "type": "forge",
        "x": 170,
        "y": 20,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "bottom",
        "type": "core",
        "x": 150,
        "y": 940,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "gate",
        "type": "relay",
        "x": 300,
        "y": 450,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "crown-amber",
        "type": "relay",
        "x": 515,
        "y": 100,
        "owner": null,
        "units": 35
      },
      {
        "id": "crown-mid",
        "type": "relay",
        "x": 525,
        "y": 500,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "crown-violet",
        "type": "relay",
        "x": 500,
        "y": 920,
        "owner": null,
        "units": 35
      },
      {
        "id": "amber-home",
        "type": "core",
        "x": 970,
        "y": 40,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "amber-gate",
        "type": "bastion",
        "x": 760,
        "y": 80,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "amber-forge",
        "type": "forge",
        "x": 770,
        "y": 420,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "violet-home",
        "type": "core",
        "x": 965,
        "y": 950,
        "owner": "violet",
        "units": 31
      },
      {
        "id": "violet-gate",
        "type": "bastion",
        "x": 740,
        "y": 915,
        "owner": "violet",
        "units": 12
      },
      {
        "id": "violet-forge",
        "type": "forge",
        "x": 745,
        "y": 590,
        "owner": "violet",
        "units": 10
      }
    ],
    "edges": [
      {
        "id": "home-upper",
        "from": "home",
        "to": "upper",
        "ticks": 83
      },
      {
        "id": "bottom-home",
        "from": "home",
        "to": "bottom",
        "ticks": 82
      },
      {
        "id": "gate-home",
        "from": "home",
        "to": "gate",
        "ticks": 70
      },
      {
        "id": "crown-amber-upper",
        "from": "upper",
        "to": "crown-amber",
        "ticks": 99,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 43
        }
      },
      {
        "id": "crown-mid-gate",
        "from": "gate",
        "to": "crown-mid",
        "ticks": 85
      },
      {
        "id": "bottom-crown-violet",
        "from": "bottom",
        "to": "crown-violet",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 43
        }
      },
      {
        "id": "amber-gate-amber-home",
        "from": "amber-home",
        "to": "amber-gate",
        "ticks": 69
      },
      {
        "id": "amber-forge-amber-gate",
        "from": "amber-gate",
        "to": "amber-forge",
        "ticks": 82
      },
      {
        "id": "amber-gate-crown-amber",
        "from": "amber-gate",
        "to": "crown-amber",
        "ticks": 83
      },
      {
        "id": "amber-forge-crown-mid",
        "from": "amber-forge",
        "to": "crown-mid",
        "ticks": 90
      },
      {
        "id": "violet-gate-violet-home",
        "from": "violet-home",
        "to": "violet-gate",
        "ticks": 68
      },
      {
        "id": "violet-forge-violet-gate",
        "from": "violet-gate",
        "to": "violet-forge",
        "ticks": 82
      },
      {
        "id": "crown-violet-violet-gate",
        "from": "violet-gate",
        "to": "crown-violet",
        "ticks": 81
      },
      {
        "id": "crown-mid-violet-forge",
        "from": "violet-forge",
        "to": "crown-mid",
        "ticks": 93
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "crown-amber",
        "crown-mid",
        "crown-violet"
      ],
      "scoreGoal": 150,
      "periodTicks": 20
    }
  },
  {
    "id": "sovereign-3-c",
    "title": "The Final Tribute",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home",
        "type": "core",
        "x": 20,
        "y": 80,
        "owner": "teal",
        "units": 27
      },
      {
        "id": "root",
        "type": "core",
        "x": 60,
        "y": 930,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "north",
        "type": "relay",
        "x": 260,
        "y": 80,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "south",
        "type": "forge",
        "x": 260,
        "y": 920,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "middle",
        "type": "bastion",
        "x": 180,
        "y": 500,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "tribute-a",
        "type": "vault",
        "x": 490,
        "y": 100,
        "owner": null,
        "units": 42
      },
      {
        "id": "tribute-b",
        "type": "vault",
        "x": 510,
        "y": 900,
        "owner": null,
        "units": 32
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 29
      },
      {
        "id": "rival",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 32
      },
      {
        "id": "north-b",
        "type": "forge",
        "x": 760,
        "y": 70,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "south-b",
        "type": "relay",
        "x": 750,
        "y": 925,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "gate-b",
        "type": "bastion",
        "x": 730,
        "y": 500,
        "owner": "copper",
        "units": 12
      }
    ],
    "edges": [
      {
        "id": "home-north",
        "from": "home",
        "to": "north",
        "ticks": 65
      },
      {
        "id": "root-south",
        "from": "root",
        "to": "south",
        "ticks": 72
      },
      {
        "id": "home-middle",
        "from": "home",
        "to": "middle",
        "ticks": 84
      },
      {
        "id": "middle-root",
        "from": "root",
        "to": "middle",
        "ticks": 88
      },
      {
        "id": "north-tribute-a",
        "from": "north",
        "to": "tribute-a",
        "ticks": 89
      },
      {
        "id": "south-tribute-b",
        "from": "south",
        "to": "tribute-b",
        "ticks": 98,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 49
        }
      },
      {
        "id": "middle-wall",
        "from": "middle",
        "to": "wall",
        "ticks": 90
      },
      {
        "id": "north-b-rival",
        "from": "rival",
        "to": "north-b",
        "ticks": 79
      },
      {
        "id": "gate-b-rival",
        "from": "rival",
        "to": "gate-b",
        "ticks": 62
      },
      {
        "id": "rival-south-b",
        "from": "rival",
        "to": "south-b",
        "ticks": 82
      },
      {
        "id": "north-b-tribute-a",
        "from": "north-b",
        "to": "tribute-a",
        "ticks": 104,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "south-b-tribute-b",
        "from": "south-b",
        "to": "tribute-b",
        "ticks": 82
      },
      {
        "id": "gate-b-wall",
        "from": "gate-b",
        "to": "wall",
        "ticks": 84
      },
      {
        "id": "gate-b-north-b",
        "from": "north-b",
        "to": "gate-b",
        "ticks": 86
      },
      {
        "id": "gate-b-south-b",
        "from": "south-b",
        "to": "gate-b",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "tribute-a",
        "tribute-b"
      ],
      "scoreGoal": 100,
      "minGarrison": 15,
      "siteGoals": {
        "tribute-a": 50,
        "tribute-b": 50
      }
    }
  },
  {
    "id": "sovereign-4-a",
    "title": "The Crownless Reaches",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home",
        "type": "core",
        "x": 10,
        "y": 80,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "mine",
        "type": "forge",
        "x": 170,
        "y": 105,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "bridge",
        "type": "relay",
        "x": 335,
        "y": 100,
        "owner": null,
        "units": 13
      },
      {
        "id": "upper-crown",
        "type": "relay",
        "x": 515,
        "y": 110,
        "owner": null,
        "units": 26
      },
      {
        "id": "low-root",
        "type": "core",
        "x": 45,
        "y": 930,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "low-guard",
        "type": "bastion",
        "x": 210,
        "y": 900,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "low-crown",
        "type": "relay",
        "x": 485,
        "y": 925,
        "owner": null,
        "units": 27
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 335,
        "y": 515,
        "owner": null,
        "units": 25
      },
      {
        "id": "inner-crown",
        "type": "relay",
        "x": 610,
        "y": 515,
        "owner": null,
        "units": 22
      },
      {
        "id": "rival",
        "type": "core",
        "x": 965,
        "y": 915,
        "owner": "copper",
        "units": 32
      },
      {
        "id": "rival-keep",
        "type": "bastion",
        "x": 755,
        "y": 915,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-forge",
        "type": "forge",
        "x": 880,
        "y": 490,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "rival-root",
        "type": "core",
        "x": 970,
        "y": 70,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "rival-relay",
        "type": "relay",
        "x": 745,
        "y": 120,
        "owner": "copper",
        "units": 10
      }
    ],
    "edges": [
      {
        "id": "home-mine",
        "from": "home",
        "to": "mine",
        "ticks": 67
      },
      {
        "id": "bridge-mine",
        "from": "mine",
        "to": "bridge",
        "ticks": 77
      },
      {
        "id": "bridge-upper-crown",
        "from": "bridge",
        "to": "upper-crown",
        "ticks": 91
      },
      {
        "id": "low-guard-low-root",
        "from": "low-root",
        "to": "low-guard",
        "ticks": 72
      },
      {
        "id": "low-crown-low-guard",
        "from": "low-guard",
        "to": "low-crown",
        "ticks": 90
      },
      {
        "id": "mine-wall",
        "from": "mine",
        "to": "wall",
        "ticks": 94
      },
      {
        "id": "inner-crown-wall",
        "from": "wall",
        "to": "inner-crown",
        "ticks": 88
      },
      {
        "id": "low-guard-wall",
        "from": "wall",
        "to": "low-guard",
        "ticks": 89
      },
      {
        "id": "inner-crown-upper-crown",
        "from": "upper-crown",
        "to": "inner-crown",
        "ticks": 105,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 48
        }
      },
      {
        "id": "inner-crown-low-crown",
        "from": "inner-crown",
        "to": "low-crown",
        "ticks": 110,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 48
        }
      },
      {
        "id": "rival-rival-keep",
        "from": "rival",
        "to": "rival-keep",
        "ticks": 66
      },
      {
        "id": "low-crown-rival-keep",
        "from": "rival-keep",
        "to": "low-crown",
        "ticks": 83
      },
      {
        "id": "rival-forge-rival-keep",
        "from": "rival-keep",
        "to": "rival-forge",
        "ticks": 85
      },
      {
        "id": "inner-crown-rival-forge",
        "from": "rival-forge",
        "to": "inner-crown",
        "ticks": 78
      },
      {
        "id": "rival-relay-rival-root",
        "from": "rival-root",
        "to": "rival-relay",
        "ticks": 66
      },
      {
        "id": "rival-relay-upper-crown",
        "from": "rival-relay",
        "to": "upper-crown",
        "ticks": 83
      },
      {
        "id": "rival-forge-rival-relay",
        "from": "rival-relay",
        "to": "rival-forge",
        "ticks": 85
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "upper-crown",
        "inner-crown",
        "low-crown"
      ],
      "scoreGoal": 155,
      "periodTicks": 20
    }
  },
  {
    "id": "sovereign-4-b",
    "title": "A Debt of Stars",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "root",
        "type": "core",
        "x": 20,
        "y": 500,
        "owner": "teal",
        "units": 31
      },
      {
        "id": "forge",
        "type": "forge",
        "x": 160,
        "y": 80,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "relay",
        "type": "relay",
        "x": 175,
        "y": 890,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "upper-bastion",
        "type": "bastion",
        "x": 340,
        "y": 80,
        "owner": null,
        "units": 22
      },
      {
        "id": "lower-store",
        "type": "vault",
        "x": 340,
        "y": 900,
        "owner": null,
        "units": 19
      },
      {
        "id": "switch",
        "type": "relay",
        "x": 300,
        "y": 480,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "tithe-east",
        "type": "vault",
        "x": 540,
        "y": 120,
        "owner": null,
        "units": 36
      },
      {
        "id": "tithe-west",
        "type": "vault",
        "x": 525,
        "y": 910,
        "owner": null,
        "units": 39
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 540,
        "y": 485,
        "owner": null,
        "units": 29
      },
      {
        "id": "rival",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "rival-root",
        "type": "core",
        "x": 970,
        "y": 70,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "rival-north",
        "type": "relay",
        "x": 765,
        "y": 110,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "rival-middle",
        "type": "bastion",
        "x": 760,
        "y": 510,
        "owner": "copper",
        "units": 13
      },
      {
        "id": "rival-south",
        "type": "forge",
        "x": 775,
        "y": 915,
        "owner": "copper",
        "units": 10
      }
    ],
    "edges": [
      {
        "id": "forge-root",
        "from": "root",
        "to": "forge",
        "ticks": 73
      },
      {
        "id": "root-switch",
        "from": "root",
        "to": "switch",
        "ticks": 67
      },
      {
        "id": "relay-root",
        "from": "root",
        "to": "relay",
        "ticks": 79
      },
      {
        "id": "forge-upper-bastion",
        "from": "forge",
        "to": "upper-bastion",
        "ticks": 84
      },
      {
        "id": "lower-store-relay",
        "from": "relay",
        "to": "lower-store",
        "ticks": 76
      },
      {
        "id": "tithe-east-upper-bastion",
        "from": "upper-bastion",
        "to": "tithe-east",
        "ticks": 97,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "lower-store-tithe-west",
        "from": "lower-store",
        "to": "tithe-west",
        "ticks": 91
      },
      {
        "id": "switch-wall",
        "from": "switch",
        "to": "wall",
        "ticks": 86
      },
      {
        "id": "switch-upper-bastion",
        "from": "switch",
        "to": "upper-bastion",
        "ticks": 90
      },
      {
        "id": "lower-store-switch",
        "from": "switch",
        "to": "lower-store",
        "ticks": 84
      },
      {
        "id": "rival-north-rival-root",
        "from": "rival-root",
        "to": "rival-north",
        "ticks": 72
      },
      {
        "id": "rival-rival-middle",
        "from": "rival",
        "to": "rival-middle",
        "ticks": 65
      },
      {
        "id": "rival-rival-south",
        "from": "rival",
        "to": "rival-south",
        "ticks": 86
      },
      {
        "id": "rival-north-tithe-east",
        "from": "rival-north",
        "to": "tithe-east",
        "ticks": 83
      },
      {
        "id": "rival-middle-wall",
        "from": "rival-middle",
        "to": "wall",
        "ticks": 82
      },
      {
        "id": "rival-south-tithe-west",
        "from": "rival-south",
        "to": "tithe-west",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 45
        }
      },
      {
        "id": "rival-middle-rival-north",
        "from": "rival-middle",
        "to": "rival-north",
        "ticks": 85
      },
      {
        "id": "rival-middle-rival-south",
        "from": "rival-middle",
        "to": "rival-south",
        "ticks": 83
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "tithe-east",
        "tithe-west"
      ],
      "scoreGoal": 104,
      "minGarrison": 14,
      "siteGoals": {
        "tithe-east": 47,
        "tithe-west": 57
      }
    }
  },
  {
    "id": "sovereign-5-a",
    "title": "The Last Debate",
    "player": "teal",
    "factions": [
      "teal",
      "copper",
      "violet"
    ],
    "nodes": [
      {
        "id": "root",
        "type": "core",
        "x": 20,
        "y": 75,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "forge",
        "type": "forge",
        "x": 175,
        "y": 80,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "gate",
        "type": "relay",
        "x": 330,
        "y": 70,
        "owner": null,
        "units": 16
      },
      {
        "id": "reserve",
        "type": "vault",
        "x": 170,
        "y": 580,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "root-low",
        "type": "core",
        "x": 30,
        "y": 930,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "western-crown",
        "type": "relay",
        "x": 320,
        "y": 925,
        "owner": null,
        "units": 34
      },
      {
        "id": "axis",
        "type": "bastion",
        "x": 525,
        "y": 490,
        "owner": null,
        "units": 31
      },
      {
        "id": "center-crown",
        "type": "relay",
        "x": 520,
        "y": 80,
        "owner": null,
        "units": 28
      },
      {
        "id": "east-crown",
        "type": "relay",
        "x": 525,
        "y": 930,
        "owner": null,
        "units": 30
      },
      {
        "id": "amber-root",
        "type": "core",
        "x": 950,
        "y": 70,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "amber-fort",
        "type": "bastion",
        "x": 760,
        "y": 75,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "amber-forge",
        "type": "forge",
        "x": 780,
        "y": 370,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "violet-root",
        "type": "core",
        "x": 970,
        "y": 940,
        "owner": "violet",
        "units": 31
      },
      {
        "id": "violet-forge",
        "type": "forge",
        "x": 780,
        "y": 920,
        "owner": "violet",
        "units": 11
      },
      {
        "id": "violet-fort",
        "type": "bastion",
        "x": 760,
        "y": 650,
        "owner": "violet",
        "units": 12
      }
    ],
    "edges": [
      {
        "id": "forge-root",
        "from": "root",
        "to": "forge",
        "ticks": 68
      },
      {
        "id": "forge-gate",
        "from": "forge",
        "to": "gate",
        "ticks": 72
      },
      {
        "id": "reserve-root",
        "from": "root",
        "to": "reserve",
        "ticks": 94
      },
      {
        "id": "reserve-root-low",
        "from": "root-low",
        "to": "reserve",
        "ticks": 85
      },
      {
        "id": "root-low-western-crown",
        "from": "root-low",
        "to": "western-crown",
        "ticks": 88
      },
      {
        "id": "axis-reserve",
        "from": "reserve",
        "to": "axis",
        "ticks": 92
      },
      {
        "id": "center-crown-gate",
        "from": "gate",
        "to": "center-crown",
        "ticks": 84
      },
      {
        "id": "east-crown-western-crown",
        "from": "western-crown",
        "to": "east-crown",
        "ticks": 101,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 48
        }
      },
      {
        "id": "axis-east-crown",
        "from": "axis",
        "to": "east-crown",
        "ticks": 91
      },
      {
        "id": "axis-center-crown",
        "from": "axis",
        "to": "center-crown",
        "ticks": 97
      },
      {
        "id": "amber-fort-amber-root",
        "from": "amber-root",
        "to": "amber-fort",
        "ticks": 69
      },
      {
        "id": "amber-fort-center-crown",
        "from": "amber-fort",
        "to": "center-crown",
        "ticks": 81
      },
      {
        "id": "amber-forge-amber-fort",
        "from": "amber-fort",
        "to": "amber-forge",
        "ticks": 82
      },
      {
        "id": "amber-forge-axis",
        "from": "amber-forge",
        "to": "axis",
        "ticks": 85
      },
      {
        "id": "violet-forge-violet-root",
        "from": "violet-root",
        "to": "violet-forge",
        "ticks": 67
      },
      {
        "id": "east-crown-violet-forge",
        "from": "violet-forge",
        "to": "east-crown",
        "ticks": 82
      },
      {
        "id": "violet-forge-violet-fort",
        "from": "violet-forge",
        "to": "violet-fort",
        "ticks": 85
      },
      {
        "id": "axis-violet-fort",
        "from": "violet-fort",
        "to": "axis",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "western-crown",
        "center-crown",
        "east-crown"
      ],
      "scoreGoal": 145,
      "periodTicks": 20
    }
  },
  {
    "id": "sovereign-5-b",
    "title": "The Toll of Passage",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "root",
        "type": "core",
        "x": 25,
        "y": 490,
        "owner": "teal",
        "units": 31
      },
      {
        "id": "upper-forge",
        "type": "forge",
        "x": 100,
        "y": 75,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "lower-root",
        "type": "core",
        "x": 100,
        "y": 925,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "narrow",
        "type": "bastion",
        "x": 300,
        "y": 80,
        "owner": null,
        "units": 16
      },
      {
        "id": "lower-bridge",
        "type": "relay",
        "x": 320,
        "y": 920,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "switch",
        "type": "relay",
        "x": 260,
        "y": 495,
        "owner": null,
        "units": 18
      },
      {
        "id": "pass-a",
        "type": "vault",
        "x": 530,
        "y": 100,
        "owner": null,
        "units": 40
      },
      {
        "id": "pass-b",
        "type": "vault",
        "x": 520,
        "y": 900,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "middle",
        "type": "bastion",
        "x": 510,
        "y": 500,
        "owner": null,
        "units": 32
      },
      {
        "id": "rival",
        "type": "core",
        "x": 970,
        "y": 85,
        "owner": "copper",
        "units": 29
      },
      {
        "id": "rival-root",
        "type": "core",
        "x": 960,
        "y": 930,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "rival-forge",
        "type": "forge",
        "x": 770,
        "y": 85,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-store",
        "type": "vault",
        "x": 745,
        "y": 925,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "rival-lock",
        "type": "bastion",
        "x": 765,
        "y": 510,
        "owner": "copper",
        "units": 13
      }
    ],
    "edges": [
      {
        "id": "root-upper-forge",
        "from": "root",
        "to": "upper-forge",
        "ticks": 83
      },
      {
        "id": "root-switch",
        "from": "root",
        "to": "switch",
        "ticks": 70
      },
      {
        "id": "lower-bridge-lower-root",
        "from": "lower-root",
        "to": "lower-bridge",
        "ticks": 74
      },
      {
        "id": "narrow-upper-forge",
        "from": "upper-forge",
        "to": "narrow",
        "ticks": 84
      },
      {
        "id": "narrow-pass-a",
        "from": "narrow",
        "to": "pass-a",
        "ticks": 104,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "lower-bridge-pass-b",
        "from": "lower-bridge",
        "to": "pass-b",
        "ticks": 105,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 42
        }
      },
      {
        "id": "middle-switch",
        "from": "switch",
        "to": "middle",
        "ticks": 85
      },
      {
        "id": "narrow-switch",
        "from": "narrow",
        "to": "switch",
        "ticks": 85
      },
      {
        "id": "lower-bridge-switch",
        "from": "lower-bridge",
        "to": "switch",
        "ticks": 85
      },
      {
        "id": "rival-rival-forge",
        "from": "rival",
        "to": "rival-forge",
        "ticks": 65
      },
      {
        "id": "rival-root-rival-store",
        "from": "rival-root",
        "to": "rival-store",
        "ticks": 68
      },
      {
        "id": "pass-a-rival-forge",
        "from": "rival-forge",
        "to": "pass-a",
        "ticks": 84
      },
      {
        "id": "pass-b-rival-store",
        "from": "rival-store",
        "to": "pass-b",
        "ticks": 82
      },
      {
        "id": "rival-forge-rival-lock",
        "from": "rival-forge",
        "to": "rival-lock",
        "ticks": 80
      },
      {
        "id": "rival-lock-rival-store",
        "from": "rival-store",
        "to": "rival-lock",
        "ticks": 80
      },
      {
        "id": "middle-rival-lock",
        "from": "rival-lock",
        "to": "middle",
        "ticks": 82
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "pass-a",
        "pass-b"
      ],
      "scoreGoal": 106,
      "minGarrison": 15,
      "siteGoals": {
        "pass-a": 53,
        "pass-b": 53
      }
    }
  },
  {
    "id": "sovereign-5-c",
    "title": "The Twin Thrones",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "root",
        "type": "core",
        "x": 25,
        "y": 75,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "forge",
        "type": "forge",
        "x": 180,
        "y": 70,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "root2",
        "type": "core",
        "x": 20,
        "y": 925,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "depot",
        "type": "vault",
        "x": 190,
        "y": 915,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "central-a",
        "type": "relay",
        "x": 180,
        "y": 485,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "throne-a",
        "type": "bastion",
        "x": 490,
        "y": 105,
        "owner": null,
        "units": 34
      },
      {
        "id": "throne-b",
        "type": "bastion",
        "x": 515,
        "y": 925,
        "owner": "copper",
        "units": 15
      },
      {
        "id": "gate",
        "type": "relay",
        "x": 490,
        "y": 500,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "rival",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 32
      },
      {
        "id": "rival-forge",
        "type": "forge",
        "x": 770,
        "y": 100,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-gate",
        "type": "bastion",
        "x": 740,
        "y": 500,
        "owner": "copper",
        "units": 13
      },
      {
        "id": "rival-reserve",
        "type": "vault",
        "x": 770,
        "y": 910,
        "owner": "copper",
        "units": 11
      }
    ],
    "edges": [
      {
        "id": "forge-root",
        "from": "root",
        "to": "forge",
        "ticks": 71
      },
      {
        "id": "forge-throne-a",
        "from": "forge",
        "to": "throne-a",
        "ticks": 108,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "depot-root2",
        "from": "root2",
        "to": "depot",
        "ticks": 72
      },
      {
        "id": "depot-throne-b",
        "from": "depot",
        "to": "throne-b",
        "ticks": 99,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 45
        }
      },
      {
        "id": "central-a-root",
        "from": "root",
        "to": "central-a",
        "ticks": 85
      },
      {
        "id": "central-a-root2",
        "from": "root2",
        "to": "central-a",
        "ticks": 87
      },
      {
        "id": "central-a-gate",
        "from": "central-a",
        "to": "gate",
        "ticks": 90
      },
      {
        "id": "rival-rival-forge",
        "from": "rival",
        "to": "rival-forge",
        "ticks": 84
      },
      {
        "id": "rival-rival-gate",
        "from": "rival",
        "to": "rival-gate",
        "ticks": 65
      },
      {
        "id": "rival-rival-reserve",
        "from": "rival",
        "to": "rival-reserve",
        "ticks": 84
      },
      {
        "id": "rival-forge-throne-a",
        "from": "rival-forge",
        "to": "throne-a",
        "ticks": 85
      },
      {
        "id": "rival-reserve-throne-b",
        "from": "rival-reserve",
        "to": "throne-b",
        "ticks": 85
      },
      {
        "id": "gate-rival-gate",
        "from": "rival-gate",
        "to": "gate",
        "ticks": 80
      },
      {
        "id": "gate-throne-a",
        "from": "gate",
        "to": "throne-a",
        "ticks": 92
      },
      {
        "id": "gate-throne-b",
        "from": "gate",
        "to": "throne-b",
        "ticks": 92
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "throne-a",
        "throne-b"
      ],
      "ticks": 600
    }
  },
  {
    "id": "sovereign-6-a",
    "title": "The Scattered Regalia",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "root",
        "type": "core",
        "x": 10,
        "y": 490,
        "owner": "teal",
        "units": 31
      },
      {
        "id": "north-root",
        "type": "core",
        "x": 50,
        "y": 55,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "north-forge",
        "type": "forge",
        "x": 225,
        "y": 50,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "south-vault",
        "type": "vault",
        "x": 125,
        "y": 925,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "guard",
        "type": "bastion",
        "x": 245,
        "y": 460,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "regalia-a",
        "type": "relay",
        "x": 480,
        "y": 80,
        "owner": null,
        "units": 27
      },
      {
        "id": "regalia-b",
        "type": "relay",
        "x": 485,
        "y": 500,
        "owner": null,
        "units": 28
      },
      {
        "id": "regalia-c",
        "type": "relay",
        "x": 495,
        "y": 920,
        "owner": null,
        "units": 28
      },
      {
        "id": "rival-root",
        "type": "core",
        "x": 960,
        "y": 80,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "rival-low-root",
        "type": "core",
        "x": 965,
        "y": 925,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-forge",
        "type": "forge",
        "x": 745,
        "y": 110,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-guard",
        "type": "bastion",
        "x": 755,
        "y": 500,
        "owner": "copper",
        "units": 15
      },
      {
        "id": "rival-vault",
        "type": "vault",
        "x": 750,
        "y": 910,
        "owner": "copper",
        "units": 10
      }
    ],
    "edges": [
      {
        "id": "guard-root",
        "from": "root",
        "to": "guard",
        "ticks": 68
      },
      {
        "id": "root-south-vault",
        "from": "root",
        "to": "south-vault",
        "ticks": 84
      },
      {
        "id": "north-forge-north-root",
        "from": "north-root",
        "to": "north-forge",
        "ticks": 65
      },
      {
        "id": "north-forge-regalia-a",
        "from": "north-forge",
        "to": "regalia-a",
        "ticks": 96,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 44
        }
      },
      {
        "id": "guard-regalia-b",
        "from": "guard",
        "to": "regalia-b",
        "ticks": 85
      },
      {
        "id": "regalia-c-south-vault",
        "from": "south-vault",
        "to": "regalia-c",
        "ticks": 105,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "guard-north-forge",
        "from": "north-forge",
        "to": "guard",
        "ticks": 91
      },
      {
        "id": "guard-south-vault",
        "from": "guard",
        "to": "south-vault",
        "ticks": 88
      },
      {
        "id": "rival-forge-rival-root",
        "from": "rival-root",
        "to": "rival-forge",
        "ticks": 71
      },
      {
        "id": "rival-low-root-rival-vault",
        "from": "rival-low-root",
        "to": "rival-vault",
        "ticks": 68
      },
      {
        "id": "rival-forge-rival-guard",
        "from": "rival-forge",
        "to": "rival-guard",
        "ticks": 86
      },
      {
        "id": "rival-guard-rival-vault",
        "from": "rival-guard",
        "to": "rival-vault",
        "ticks": 86
      },
      {
        "id": "regalia-a-rival-forge",
        "from": "rival-forge",
        "to": "regalia-a",
        "ticks": 84
      },
      {
        "id": "regalia-b-rival-guard",
        "from": "rival-guard",
        "to": "regalia-b",
        "ticks": 81
      },
      {
        "id": "regalia-c-rival-vault",
        "from": "rival-vault",
        "to": "regalia-c",
        "ticks": 87
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "regalia-a",
        "regalia-b",
        "regalia-c"
      ],
      "scoreGoal": 170,
      "periodTicks": 20
    }
  },
  {
    "id": "sovereign-6-b",
    "title": "The Sovereign Ledger",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "root-a",
        "type": "core",
        "x": 20,
        "y": 80,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "root-b",
        "type": "core",
        "x": 35,
        "y": 930,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "north",
        "type": "relay",
        "x": 230,
        "y": 85,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "south",
        "type": "vault",
        "x": 210,
        "y": 925,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "mid",
        "type": "forge",
        "x": 150,
        "y": 500,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "ledger-a",
        "type": "vault",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 40
      },
      {
        "id": "ledger-b",
        "type": "vault",
        "x": 490,
        "y": 900,
        "owner": null,
        "units": 42
      },
      {
        "id": "lock",
        "type": "bastion",
        "x": 480,
        "y": 500,
        "owner": null,
        "units": 34
      },
      {
        "id": "rival",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 33
      },
      {
        "id": "rival-root",
        "type": "core",
        "x": 960,
        "y": 80,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "upper-b",
        "type": "bastion",
        "x": 745,
        "y": 100,
        "owner": "copper",
        "units": 13
      },
      {
        "id": "middle-b",
        "type": "relay",
        "x": 760,
        "y": 500,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "lower-b",
        "type": "forge",
        "x": 750,
        "y": 900,
        "owner": "copper",
        "units": 11
      }
    ],
    "edges": [
      {
        "id": "north-root-a",
        "from": "root-a",
        "to": "north",
        "ticks": 68
      },
      {
        "id": "root-b-south",
        "from": "root-b",
        "to": "south",
        "ticks": 70
      },
      {
        "id": "mid-root-a",
        "from": "root-a",
        "to": "mid",
        "ticks": 85
      },
      {
        "id": "mid-root-b",
        "from": "root-b",
        "to": "mid",
        "ticks": 88
      },
      {
        "id": "ledger-a-north",
        "from": "north",
        "to": "ledger-a",
        "ticks": 101,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 46
        }
      },
      {
        "id": "ledger-b-south",
        "from": "south",
        "to": "ledger-b",
        "ticks": 101,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 46
        }
      },
      {
        "id": "lock-mid",
        "from": "mid",
        "to": "lock",
        "ticks": 90
      },
      {
        "id": "rival-root-upper-b",
        "from": "rival-root",
        "to": "upper-b",
        "ticks": 74
      },
      {
        "id": "middle-b-rival",
        "from": "rival",
        "to": "middle-b",
        "ticks": 65
      },
      {
        "id": "lower-b-rival",
        "from": "rival",
        "to": "lower-b",
        "ticks": 84
      },
      {
        "id": "ledger-a-upper-b",
        "from": "upper-b",
        "to": "ledger-a",
        "ticks": 83
      },
      {
        "id": "lock-middle-b",
        "from": "middle-b",
        "to": "lock",
        "ticks": 80
      },
      {
        "id": "ledger-b-lower-b",
        "from": "lower-b",
        "to": "ledger-b",
        "ticks": 84
      },
      {
        "id": "middle-b-upper-b",
        "from": "middle-b",
        "to": "upper-b",
        "ticks": 81
      },
      {
        "id": "lower-b-middle-b",
        "from": "middle-b",
        "to": "lower-b",
        "ticks": 83
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "ledger-a",
        "ledger-b"
      ],
      "scoreGoal": 110,
      "minGarrison": 16,
      "siteGoals": {
        "ledger-a": 55,
        "ledger-b": 55
      }
    }
  },
  {
    "id": "sovereign-6-c",
    "title": "The Veil Ascendant",
    "player": "teal",
    "factions": [
      "teal",
      "copper",
      "violet"
    ],
    "nodes": [
      {
        "id": "home",
        "type": "core",
        "x": 10,
        "y": 480,
        "owner": "teal",
        "units": 33
      },
      {
        "id": "home-north",
        "type": "forge",
        "x": 85,
        "y": 75,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "forge",
        "type": "core",
        "x": 245,
        "y": 70,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "depot",
        "type": "vault",
        "x": 110,
        "y": 925,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "gate",
        "type": "relay",
        "x": 260,
        "y": 485,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "lower-gate",
        "type": "bastion",
        "x": 290,
        "y": 925,
        "owner": null,
        "units": 17
      },
      {
        "id": "throne",
        "type": "bastion",
        "x": 520,
        "y": 500,
        "owner": null,
        "units": 44
      },
      {
        "id": "seal-n",
        "type": "relay",
        "x": 500,
        "y": 80,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "seal-s",
        "type": "relay",
        "x": 510,
        "y": 920,
        "owner": "violet",
        "units": 9
      },
      {
        "id": "amber-root",
        "type": "core",
        "x": 965,
        "y": 70,
        "owner": "copper",
        "units": 32
      },
      {
        "id": "amber-fort",
        "type": "bastion",
        "x": 755,
        "y": 75,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "amber-gate",
        "type": "relay",
        "x": 750,
        "y": 355,
        "owner": "copper",
        "units": 18
      },
      {
        "id": "violet-root",
        "type": "core",
        "x": 965,
        "y": 930,
        "owner": "violet",
        "units": 32
      },
      {
        "id": "violet-forge",
        "type": "forge",
        "x": 755,
        "y": 930,
        "owner": "violet",
        "units": 12
      },
      {
        "id": "violet-fort",
        "type": "bastion",
        "x": 755,
        "y": 645,
        "owner": "violet",
        "units": 20
      }
    ],
    "edges": [
      {
        "id": "gate-home",
        "from": "home",
        "to": "gate",
        "ticks": 67
      },
      {
        "id": "forge-home-north",
        "from": "home-north",
        "to": "forge",
        "ticks": 65
      },
      {
        "id": "depot-home",
        "from": "home",
        "to": "depot",
        "ticks": 89
      },
      {
        "id": "depot-lower-gate",
        "from": "depot",
        "to": "lower-gate",
        "ticks": 72
      },
      {
        "id": "forge-seal-n",
        "from": "forge",
        "to": "seal-n",
        "ticks": 98,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "gate-throne",
        "from": "gate",
        "to": "throne",
        "ticks": 101
      },
      {
        "id": "lower-gate-seal-s",
        "from": "lower-gate",
        "to": "seal-s",
        "ticks": 92,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 45
        }
      },
      {
        "id": "forge-gate",
        "from": "forge",
        "to": "gate",
        "ticks": 88
      },
      {
        "id": "gate-lower-gate",
        "from": "gate",
        "to": "lower-gate",
        "ticks": 89
      },
      {
        "id": "amber-fort-amber-root",
        "from": "amber-root",
        "to": "amber-fort",
        "ticks": 68
      },
      {
        "id": "amber-fort-seal-n",
        "from": "amber-fort",
        "to": "seal-n",
        "ticks": 84
      },
      {
        "id": "amber-fort-amber-gate",
        "from": "amber-fort",
        "to": "amber-gate",
        "ticks": 82
      },
      {
        "id": "amber-gate-throne",
        "from": "amber-gate",
        "to": "throne",
        "ticks": 88
      },
      {
        "id": "violet-forge-violet-root",
        "from": "violet-root",
        "to": "violet-forge",
        "ticks": 67
      },
      {
        "id": "seal-s-violet-forge",
        "from": "violet-forge",
        "to": "seal-s",
        "ticks": 84
      },
      {
        "id": "violet-forge-violet-fort",
        "from": "violet-forge",
        "to": "violet-fort",
        "ticks": 80
      },
      {
        "id": "throne-violet-fort",
        "from": "violet-fort",
        "to": "throne",
        "ticks": 88
      },
      {
        "id": "seal-n-throne",
        "from": "seal-n",
        "to": "throne",
        "ticks": 95
      },
      {
        "id": "seal-s-throne",
        "from": "seal-s",
        "to": "throne",
        "ticks": 96
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "throne"
      ],
      "ticks": 700
    }
  }
];
export const layouts={
  "sovereign-proto-circuit": {
    "portrait": {
      "home-0": [
        492,
        0
      ],
      "gate-0": [
        186,
        100
      ],
      "forge-0": [
        744,
        1
      ],
      "seal-0": [
        547,
        319
      ],
      "home-1": [
        965,
        869
      ],
      "gate-1": [
        946,
        492
      ],
      "forge-1": [
        747,
        981
      ],
      "seal-1": [
        530,
        732
      ],
      "home-2": [
        25,
        928
      ],
      "gate-2": [
        263,
        875
      ],
      "forge-2": [
        54,
        488
      ],
      "seal-2": [
        212,
        668
      ],
      "forum": [
        490,
        550
      ]
    },
    "landscape": {
      "home-0": [
        0,
        492
      ],
      "gate-0": [
        100,
        186
      ],
      "forge-0": [
        1,
        744
      ],
      "seal-0": [
        319,
        547
      ],
      "home-1": [
        869,
        965
      ],
      "gate-1": [
        492,
        946
      ],
      "forge-1": [
        981,
        747
      ],
      "seal-1": [
        732,
        530
      ],
      "home-2": [
        928,
        25
      ],
      "gate-2": [
        875,
        263
      ],
      "forge-2": [
        488,
        54
      ],
      "seal-2": [
        668,
        212
      ],
      "forum": [
        550,
        490
      ]
    }
  },
  "sovereign-proto-hold": {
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
      "seal-0": [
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
      "seal-1": [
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
      "seal-2": [
        100,
        450
      ],
      "throne": [
        500,
        475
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
      "seal-0": [
        450,
        900
      ],
      "home-1": [
        940,
        900
      ],
      "forge-1": [
        700,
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
      "seal-1": [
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
      "seal-2": [
        450,
        100
      ],
      "throne": [
        475,
        500
      ]
    }
  },
  "sovereign-proto-quota": {
    "portrait": {
      "home-l": [
        500,
        20
      ],
      "home-r": [
        500,
        980
      ],
      "root-l": [
        935,
        100
      ],
      "root-r": [
        935,
        900
      ],
      "forge-l": [
        50,
        145
      ],
      "forge-r": [
        50,
        855
      ],
      "north-l": [
        95,
        345
      ],
      "north-r": [
        95,
        655
      ],
      "gate-l": [
        500,
        270
      ],
      "gate-r": [
        500,
        730
      ],
      "reserve-l": [
        855,
        350
      ],
      "reserve-r": [
        855,
        650
      ],
      "crown-a": [
        100,
        500
      ],
      "crown-wall": [
        500,
        500
      ],
      "crown-b": [
        900,
        500
      ]
    },
    "landscape": {
      "home-l": [
        20,
        500
      ],
      "home-r": [
        980,
        500
      ],
      "root-l": [
        100,
        935
      ],
      "root-r": [
        900,
        935
      ],
      "forge-l": [
        145,
        50
      ],
      "forge-r": [
        855,
        50
      ],
      "north-l": [
        345,
        95
      ],
      "north-r": [
        655,
        95
      ],
      "gate-l": [
        270,
        500
      ],
      "gate-r": [
        730,
        500
      ],
      "reserve-l": [
        350,
        855
      ],
      "reserve-r": [
        650,
        855
      ],
      "crown-a": [
        500,
        100
      ],
      "crown-wall": [
        500,
        500
      ],
      "crown-b": [
        500,
        900
      ]
    }
  },
  "sovereign-2-a": {
    "portrait": {
      "spire": [
        120,
        20
      ],
      "root": [
        900,
        75
      ],
      "forge": [
        100,
        225
      ],
      "lower": [
        900,
        260
      ],
      "signal": [
        500,
        170
      ],
      "north-crest": [
        90,
        440
      ],
      "middle-wall": [
        500,
        510
      ],
      "south-crest": [
        900,
        535
      ],
      "rival": [
        500,
        970
      ],
      "upper-fort": [
        100,
        730
      ],
      "west-relay": [
        510,
        740
      ],
      "south-forge": [
        925,
        745
      ]
    },
    "landscape": {
      "spire": [
        20,
        120
      ],
      "root": [
        75,
        900
      ],
      "forge": [
        225,
        100
      ],
      "lower": [
        260,
        900
      ],
      "signal": [
        170,
        500
      ],
      "north-crest": [
        440,
        90
      ],
      "middle-wall": [
        510,
        500
      ],
      "south-crest": [
        535,
        900
      ],
      "rival": [
        970,
        500
      ],
      "upper-fort": [
        730,
        100
      ],
      "west-relay": [
        740,
        510
      ],
      "south-forge": [
        745,
        925
      ]
    }
  },
  "sovereign-2-b": {
    "portrait": {
      "core-a": [
        500,
        20
      ],
      "forge-a": [
        55,
        150
      ],
      "root-a": [
        935,
        125
      ],
      "gate-a": [
        120,
        320
      ],
      "wall-a": [
        500,
        270
      ],
      "store-a": [
        865,
        340
      ],
      "tax-n": [
        95,
        520
      ],
      "spire": [
        500,
        500
      ],
      "tax-s": [
        925,
        510
      ],
      "core-b": [
        80,
        980
      ],
      "root-b": [
        930,
        955
      ],
      "forge-b": [
        100,
        765
      ],
      "wall-b": [
        510,
        760
      ],
      "store-b": [
        890,
        745
      ]
    },
    "landscape": {
      "core-a": [
        20,
        500
      ],
      "forge-a": [
        150,
        55
      ],
      "root-a": [
        125,
        935
      ],
      "gate-a": [
        320,
        120
      ],
      "wall-a": [
        270,
        500
      ],
      "store-a": [
        340,
        865
      ],
      "tax-n": [
        520,
        95
      ],
      "spire": [
        500,
        500
      ],
      "tax-s": [
        510,
        925
      ],
      "core-b": [
        980,
        80
      ],
      "root-b": [
        955,
        930
      ],
      "forge-b": [
        765,
        100
      ],
      "wall-b": [
        760,
        510
      ],
      "store-b": [
        745,
        890
      ]
    }
  },
  "sovereign-3-a": {
    "portrait": {
      "base": [
        470,
        20
      ],
      "haven": [
        940,
        75
      ],
      "wing": [
        80,
        205
      ],
      "low": [
        920,
        250
      ],
      "lock": [
        480,
        285
      ],
      "crown": [
        130,
        490
      ],
      "sceptre": [
        510,
        515
      ],
      "reserve": [
        930,
        485
      ],
      "rival": [
        120,
        970
      ],
      "rival-haven": [
        900,
        960
      ],
      "east-wall": [
        100,
        720
      ],
      "east-lock": [
        500,
        760
      ],
      "east-forge": [
        915,
        740
      ]
    },
    "landscape": {
      "base": [
        20,
        470
      ],
      "haven": [
        75,
        940
      ],
      "wing": [
        205,
        80
      ],
      "low": [
        250,
        920
      ],
      "lock": [
        285,
        480
      ],
      "crown": [
        490,
        130
      ],
      "sceptre": [
        515,
        510
      ],
      "reserve": [
        485,
        930
      ],
      "rival": [
        970,
        120
      ],
      "rival-haven": [
        960,
        900
      ],
      "east-wall": [
        720,
        100
      ],
      "east-lock": [
        760,
        500
      ],
      "east-forge": [
        740,
        915
      ]
    }
  },
  "sovereign-3-b": {
    "portrait": {
      "home": [
        500,
        25
      ],
      "upper": [
        20,
        170
      ],
      "bottom": [
        940,
        150
      ],
      "gate": [
        450,
        300
      ],
      "crown-amber": [
        100,
        515
      ],
      "crown-mid": [
        500,
        525
      ],
      "crown-violet": [
        920,
        500
      ],
      "amber-home": [
        40,
        970
      ],
      "amber-gate": [
        80,
        760
      ],
      "amber-forge": [
        420,
        770
      ],
      "violet-home": [
        950,
        965
      ],
      "violet-gate": [
        915,
        740
      ],
      "violet-forge": [
        590,
        745
      ]
    },
    "landscape": {
      "home": [
        25,
        500
      ],
      "upper": [
        170,
        20
      ],
      "bottom": [
        150,
        940
      ],
      "gate": [
        300,
        450
      ],
      "crown-amber": [
        515,
        100
      ],
      "crown-mid": [
        525,
        500
      ],
      "crown-violet": [
        500,
        920
      ],
      "amber-home": [
        970,
        40
      ],
      "amber-gate": [
        760,
        80
      ],
      "amber-forge": [
        770,
        420
      ],
      "violet-home": [
        965,
        950
      ],
      "violet-gate": [
        740,
        915
      ],
      "violet-forge": [
        745,
        590
      ]
    }
  },
  "sovereign-3-c": {
    "portrait": {
      "home": [
        80,
        20
      ],
      "root": [
        930,
        60
      ],
      "north": [
        80,
        260
      ],
      "south": [
        920,
        260
      ],
      "middle": [
        500,
        180
      ],
      "tribute-a": [
        100,
        490
      ],
      "tribute-b": [
        900,
        510
      ],
      "wall": [
        500,
        500
      ],
      "rival": [
        500,
        970
      ],
      "north-b": [
        70,
        760
      ],
      "south-b": [
        925,
        750
      ],
      "gate-b": [
        500,
        730
      ]
    },
    "landscape": {
      "home": [
        20,
        80
      ],
      "root": [
        60,
        930
      ],
      "north": [
        260,
        80
      ],
      "south": [
        260,
        920
      ],
      "middle": [
        180,
        500
      ],
      "tribute-a": [
        490,
        100
      ],
      "tribute-b": [
        510,
        900
      ],
      "wall": [
        500,
        500
      ],
      "rival": [
        970,
        500
      ],
      "north-b": [
        760,
        70
      ],
      "south-b": [
        750,
        925
      ],
      "gate-b": [
        730,
        500
      ]
    }
  },
  "sovereign-4-a": {
    "portrait": {
      "home": [
        0,
        0
      ],
      "mine": [
        190,
        200
      ],
      "bridge": [
        0,
        390
      ],
      "upper-crown": [
        190,
        550
      ],
      "rival-relay": [
        0,
        790
      ],
      "rival-root": [
        190,
        1000
      ],
      "low-root": [
        1000,
        0
      ],
      "low-guard": [
        1000,
        250
      ],
      "low-crown": [
        810,
        500
      ],
      "rival-keep": [
        1000,
        760
      ],
      "rival": [
        1000,
        1000
      ],
      "wall": [
        450,
        350
      ],
      "inner-crown": [
        480,
        600
      ],
      "rival-forge": [
        490,
        900
      ]
    },
    "landscape": {
      "home": [
        10,
        80
      ],
      "mine": [
        170,
        105
      ],
      "bridge": [
        335,
        100
      ],
      "upper-crown": [
        515,
        110
      ],
      "low-root": [
        45,
        930
      ],
      "low-guard": [
        210,
        900
      ],
      "low-crown": [
        485,
        925
      ],
      "wall": [
        335,
        515
      ],
      "inner-crown": [
        610,
        515
      ],
      "rival": [
        965,
        915
      ],
      "rival-keep": [
        755,
        915
      ],
      "rival-forge": [
        880,
        490
      ],
      "rival-root": [
        970,
        70
      ],
      "rival-relay": [
        745,
        120
      ]
    }
  },
  "sovereign-4-b": {
    "portrait": {
      "root": [
        500,
        20
      ],
      "forge": [
        80,
        160
      ],
      "relay": [
        890,
        175
      ],
      "upper-bastion": [
        80,
        340
      ],
      "lower-store": [
        900,
        340
      ],
      "switch": [
        480,
        300
      ],
      "tithe-east": [
        120,
        540
      ],
      "tithe-west": [
        910,
        525
      ],
      "wall": [
        485,
        540
      ],
      "rival": [
        500,
        970
      ],
      "rival-root": [
        70,
        970
      ],
      "rival-north": [
        110,
        765
      ],
      "rival-middle": [
        510,
        760
      ],
      "rival-south": [
        915,
        775
      ]
    },
    "landscape": {
      "root": [
        20,
        500
      ],
      "forge": [
        160,
        80
      ],
      "relay": [
        175,
        890
      ],
      "upper-bastion": [
        340,
        80
      ],
      "lower-store": [
        340,
        900
      ],
      "switch": [
        300,
        480
      ],
      "tithe-east": [
        540,
        120
      ],
      "tithe-west": [
        525,
        910
      ],
      "wall": [
        540,
        485
      ],
      "rival": [
        970,
        500
      ],
      "rival-root": [
        970,
        70
      ],
      "rival-north": [
        765,
        110
      ],
      "rival-middle": [
        760,
        510
      ],
      "rival-south": [
        775,
        915
      ]
    }
  },
  "sovereign-5-a": {
    "portrait": {
      "root": [
        0,
        0
      ],
      "forge": [
        190,
        200
      ],
      "gate": [
        0,
        390
      ],
      "reserve": [
        530,
        200
      ],
      "root-low": [
        1000,
        0
      ],
      "western-crown": [
        1000,
        350
      ],
      "axis": [
        460,
        500
      ],
      "center-crown": [
        190,
        550
      ],
      "east-crown": [
        1000,
        570
      ],
      "amber-root": [
        190,
        1000
      ],
      "amber-fort": [
        0,
        790
      ],
      "amber-forge": [
        380,
        790
      ],
      "violet-root": [
        1000,
        1000
      ],
      "violet-forge": [
        810,
        790
      ],
      "violet-fort": [
        620,
        790
      ]
    },
    "landscape": {
      "root": [
        20,
        75
      ],
      "forge": [
        175,
        80
      ],
      "gate": [
        330,
        70
      ],
      "reserve": [
        170,
        580
      ],
      "root-low": [
        30,
        930
      ],
      "western-crown": [
        320,
        925
      ],
      "axis": [
        525,
        490
      ],
      "center-crown": [
        520,
        80
      ],
      "east-crown": [
        525,
        930
      ],
      "amber-root": [
        950,
        70
      ],
      "amber-fort": [
        760,
        75
      ],
      "amber-forge": [
        780,
        370
      ],
      "violet-root": [
        970,
        940
      ],
      "violet-forge": [
        780,
        920
      ],
      "violet-fort": [
        760,
        650
      ]
    }
  },
  "sovereign-5-b": {
    "portrait": {
      "root": [
        490,
        25
      ],
      "upper-forge": [
        75,
        100
      ],
      "lower-root": [
        925,
        100
      ],
      "narrow": [
        80,
        300
      ],
      "lower-bridge": [
        920,
        320
      ],
      "switch": [
        495,
        260
      ],
      "pass-a": [
        100,
        530
      ],
      "pass-b": [
        900,
        520
      ],
      "middle": [
        500,
        510
      ],
      "rival": [
        85,
        970
      ],
      "rival-root": [
        930,
        960
      ],
      "rival-forge": [
        85,
        770
      ],
      "rival-store": [
        925,
        745
      ],
      "rival-lock": [
        510,
        765
      ]
    },
    "landscape": {
      "root": [
        25,
        490
      ],
      "upper-forge": [
        100,
        75
      ],
      "lower-root": [
        100,
        925
      ],
      "narrow": [
        300,
        80
      ],
      "lower-bridge": [
        320,
        920
      ],
      "switch": [
        260,
        495
      ],
      "pass-a": [
        530,
        100
      ],
      "pass-b": [
        520,
        900
      ],
      "middle": [
        510,
        500
      ],
      "rival": [
        970,
        85
      ],
      "rival-root": [
        960,
        930
      ],
      "rival-forge": [
        770,
        85
      ],
      "rival-store": [
        745,
        925
      ],
      "rival-lock": [
        765,
        510
      ]
    }
  },
  "sovereign-5-c": {
    "portrait": {
      "root": [
        75,
        25
      ],
      "forge": [
        70,
        180
      ],
      "root2": [
        925,
        20
      ],
      "depot": [
        915,
        190
      ],
      "central-a": [
        485,
        180
      ],
      "throne-a": [
        105,
        490
      ],
      "throne-b": [
        925,
        515
      ],
      "gate": [
        500,
        490
      ],
      "rival": [
        500,
        970
      ],
      "rival-forge": [
        100,
        770
      ],
      "rival-gate": [
        500,
        740
      ],
      "rival-reserve": [
        910,
        770
      ]
    },
    "landscape": {
      "root": [
        25,
        75
      ],
      "forge": [
        180,
        70
      ],
      "root2": [
        20,
        925
      ],
      "depot": [
        190,
        915
      ],
      "central-a": [
        180,
        485
      ],
      "throne-a": [
        490,
        105
      ],
      "throne-b": [
        515,
        925
      ],
      "gate": [
        490,
        500
      ],
      "rival": [
        970,
        500
      ],
      "rival-forge": [
        770,
        100
      ],
      "rival-gate": [
        740,
        500
      ],
      "rival-reserve": [
        770,
        910
      ]
    }
  },
  "sovereign-6-a": {
    "portrait": {
      "root": [
        490,
        10
      ],
      "north-root": [
        55,
        50
      ],
      "north-forge": [
        50,
        225
      ],
      "south-vault": [
        925,
        125
      ],
      "guard": [
        460,
        245
      ],
      "regalia-a": [
        80,
        480
      ],
      "regalia-b": [
        500,
        485
      ],
      "regalia-c": [
        920,
        495
      ],
      "rival-root": [
        80,
        960
      ],
      "rival-low-root": [
        925,
        965
      ],
      "rival-forge": [
        110,
        745
      ],
      "rival-guard": [
        500,
        755
      ],
      "rival-vault": [
        910,
        750
      ]
    },
    "landscape": {
      "root": [
        10,
        490
      ],
      "north-root": [
        50,
        55
      ],
      "north-forge": [
        225,
        50
      ],
      "south-vault": [
        125,
        925
      ],
      "guard": [
        245,
        460
      ],
      "regalia-a": [
        480,
        80
      ],
      "regalia-b": [
        485,
        500
      ],
      "regalia-c": [
        495,
        920
      ],
      "rival-root": [
        960,
        80
      ],
      "rival-low-root": [
        965,
        925
      ],
      "rival-forge": [
        745,
        110
      ],
      "rival-guard": [
        755,
        500
      ],
      "rival-vault": [
        750,
        910
      ]
    }
  },
  "sovereign-6-b": {
    "portrait": {
      "root-a": [
        80,
        20
      ],
      "root-b": [
        930,
        35
      ],
      "north": [
        85,
        230
      ],
      "south": [
        925,
        210
      ],
      "mid": [
        500,
        150
      ],
      "ledger-a": [
        100,
        500
      ],
      "ledger-b": [
        900,
        490
      ],
      "lock": [
        500,
        480
      ],
      "rival": [
        500,
        970
      ],
      "rival-root": [
        80,
        960
      ],
      "upper-b": [
        100,
        745
      ],
      "middle-b": [
        500,
        760
      ],
      "lower-b": [
        900,
        750
      ]
    },
    "landscape": {
      "root-a": [
        20,
        80
      ],
      "root-b": [
        35,
        930
      ],
      "north": [
        230,
        85
      ],
      "south": [
        210,
        925
      ],
      "mid": [
        150,
        500
      ],
      "ledger-a": [
        500,
        100
      ],
      "ledger-b": [
        490,
        900
      ],
      "lock": [
        480,
        500
      ],
      "rival": [
        970,
        500
      ],
      "rival-root": [
        960,
        80
      ],
      "upper-b": [
        745,
        100
      ],
      "middle-b": [
        760,
        500
      ],
      "lower-b": [
        750,
        900
      ]
    }
  },
  "sovereign-6-c": {
    "portrait": {
      "home": [
        480,
        10
      ],
      "home-north": [
        75,
        85
      ],
      "forge": [
        70,
        245
      ],
      "depot": [
        925,
        110
      ],
      "gate": [
        485,
        260
      ],
      "lower-gate": [
        925,
        290
      ],
      "throne": [
        500,
        520
      ],
      "seal-n": [
        80,
        500
      ],
      "seal-s": [
        920,
        510
      ],
      "amber-root": [
        70,
        965
      ],
      "amber-fort": [
        75,
        755
      ],
      "amber-gate": [
        355,
        750
      ],
      "violet-root": [
        930,
        965
      ],
      "violet-forge": [
        930,
        755
      ],
      "violet-fort": [
        645,
        755
      ]
    },
    "landscape": {
      "home": [
        10,
        480
      ],
      "home-north": [
        85,
        75
      ],
      "forge": [
        245,
        70
      ],
      "depot": [
        110,
        925
      ],
      "gate": [
        260,
        485
      ],
      "lower-gate": [
        290,
        925
      ],
      "throne": [
        520,
        500
      ],
      "seal-n": [
        500,
        80
      ],
      "seal-s": [
        510,
        920
      ],
      "amber-root": [
        965,
        70
      ],
      "amber-fort": [
        755,
        75
      ],
      "amber-gate": [
        750,
        355
      ],
      "violet-root": [
        965,
        930
      ],
      "violet-forge": [
        755,
        930
      ],
      "violet-fort": [
        780,
        745
      ]
    }
  }
};
export const metadata={
  "sovereign-proto-circuit": {
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "echo-root"
    },
    "note": "Each faction owns an isolated Seal and cannot score until it reconnects. Two alternative connections via Gate and Forge; the central Forum Bastion can cross-cut any rival supply.",
    "objective": "circuit"
  },
  "sovereign-proto-quota": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Both sides hold two deployed supply routes with distinct travel windows. The opposing Gate threatens the center; the two exterior Crown Vaults require equal paid quota50 and reserve14.",
    "objective": "commit"
  },
  "sovereign-proto-hold": {
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "fortification"
    },
    "note": "Capture the central Throne and maintain connected control for 30 seconds. Each rival has a faster direct inner bridge route, while your starting Keep allows a flank through the boundary Seals. Cut opposing bridge supply or seize their Forge reserves to prevent mass reinforcement.",
    "objective": "hold"
  },
  "sovereign-2-a": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Two unconnected scoring Crests; your two supply roots face a unified rival with three occupied routes. Time the northern direct crossing or attack via the lower reserve. The central Wall opens lateral pressure, but earns no score.",
    "objective": "circuit"
  },
  "sovereign-2-b": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Two unequal quota sites, north48 and south52, with different approach phases and a central defensive line. Your occupied southern Store gives an alternative reserve; rival central Wall is already occupied. Enemy southern reserve is also occupied.",
    "objective": "commit"
  },
  "sovereign-3-a": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Capture Crown and Sceptre, then retain both 25 seconds. Upper phase window versus central direct attack; the independent southern reserve is useful for cutting enemy flank supply. Your central Lock is supplied and occupied, enabling a faster central assault.",
    "objective": "hold"
  },
  "sovereign-3-b": {
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "echo-root"
    },
    "note": "Asymmetric three-way fork: your two uneven western Cores and occupied center Gate face two rival eastern corners that can independently cut the center Relay. Optional timed outer approaches, score from any supplied Crown. You initially control central scoring Crown with only eight units; two rivals can attack it directly from their Forge, while the outer Crowns remain heavily guarded neutral.",
    "objective": "circuit"
  },
  "sovereign-3-c": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Two occupied Core roots and alternate outward deployment oppose a unified rival three-lane defense. Pay 50 units at each Tribute Vault without stripping the garrison; opening timings differ by route. Both sides start an occupied central garrison, your southern Vault is the easier neutral target.",
    "objective": "commit"
  },
  "sovereign-4-a": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Your separated western roots and enemy eastern supply network face three scored Crowns in an offset corridor. Timed lateral links allow switching between Crowns; a double capture or severing the central link can decide the race.",
    "objective": "circuit"
  },
  "sovereign-4-b": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Your single Core supplies a hub with two uneven Tithes. Enemy two roots hold all three approach positions. Secure the closer northern phase or pressure the southern57 deposit, never strip your garrison.",
    "objective": "commit"
  },
  "sovereign-5-a": {
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "echo-root"
    },
    "note": "Three-way asym territory: your two western supply roots link a neutral central Bastion and a flank Crown. Two eastern rivals attack distinct Crown edges. Your lower path opens a timed alternate route to the eastern Crown. Your Gate is initially unclaimed, demanding actual commitment before central scoring.",
    "objective": "circuit"
  },
  "sovereign-5-b": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Opposite timed passages lead to equal53 deposits. Your independent southern root supports a Relay, while the opponent has a Vault reserve. Central lock can be cut without necessarily losing either outer path. Northern approach Bastion initially neutral; rival approaches already occupied. Opponent starts occupying southern paid Vault; you must retake it to complete both objectives.",
    "objective": "commit"
  },
  "sovereign-5-c": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Two Thrones and one central switch. Your two western Cores can independently contest both through phased outer routes; opponent central secure bastion feeds reinforcements. Hold both for30 seconds. Enemy already occupies southern Throne; you must take it rather than race merely neutral sites. Central switch also held by opponent; flank both or cut its supply.",
    "objective": "hold"
  },
  "sovereign-6-a": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Three Regalia spread across outer routes and central contested approach. Your two western Cores and one enemy two-root network have overlapping reserve choices; time the two different windows without abandoning middle score.",
    "objective": "circuit"
  },
  "sovereign-6-b": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Final Treasury two independent55 quotas with opposing timed approaches and occupied rival central reinforcement. Keep each paid Vault supplied while preserving16 units minimum.",
    "objective": "commit"
  },
  "sovereign-6-c": {
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "fortification"
    },
    "note": "Final three-faction Throne. Two asymmetric rival gates have faster direct approaches. Your central Gate, upper phase route and independent lower reserve enable alternative capture and denial paths. Maintain supplied Throne control35 seconds. Northern Core is further outward on timed approach; lower Gate starts neutral, not an instant supply route. Both rivals already occupy their boundary Seal and stronger forward garrisons. Your Throne attack competes with prepared two-rival routes, but side supply can be cut.",
    "objective": "hold"
  }
};
export const itineraries=[
  {
    "id": "sovereign-convergence-proto",
    "name": "The Crown Parliament",
    "fronts": [
      "sovereign-proto-circuit",
      "sovereign-proto-quota",
      "sovereign-proto-hold"
    ],
    "sector": "sovereign-convergence",
    "rankedSeed": 1
  },
  {
    "id": "sovereign-diadem",
    "name": "The Shattered Diadem",
    "fronts": [
      "sovereign-2-a",
      "sovereign-2-b"
    ],
    "sector": "sovereign-convergence",
    "rankedSeed": 1
  },
  {
    "id": "sovereign-republic",
    "name": "The Broken Sceptre",
    "fronts": [
      "sovereign-3-a",
      "sovereign-3-b",
      "sovereign-3-c"
    ],
    "sector": "sovereign-convergence",
    "rankedSeed": 1
  },
  {
    "id": "sovereign-crownless",
    "name": "Crownless Reaches",
    "fronts": [
      "sovereign-4-a",
      "sovereign-4-b"
    ],
    "sector": "sovereign-convergence",
    "rankedSeed": 1
  },
  {
    "id": "sovereign-twin-thrones",
    "name": "The Twin Thrones",
    "fronts": [
      "sovereign-5-a",
      "sovereign-5-b",
      "sovereign-5-c"
    ],
    "sector": "sovereign-convergence",
    "rankedSeed": 1
  },
  {
    "id": "sovereign-ascendant",
    "name": "The Veil Ascendant",
    "fronts": [
      "sovereign-6-a",
      "sovereign-6-b",
      "sovereign-6-c"
    ],
    "sector": "sovereign-convergence",
    "rankedSeed": 1
  }
];
export const labels={
  "sovereign-proto-circuit": {
    "home-0": "Aster Home",
    "gate-0": "Aster Gate",
    "forge-0": "Aster Forge",
    "seal-0": "Aster Seal",
    "home-1": "Lyra Home",
    "gate-1": "Lyra Gate",
    "forge-1": "Lyra Forge",
    "seal-1": "Lyra Seal",
    "home-2": "Vesper Home",
    "gate-2": "Vesper Gate",
    "forge-2": "Vesper Forge",
    "seal-2": "Vesper Seal",
    "forum": "Forum"
  },
  "sovereign-proto-quota": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "gate-l": "Aster Gate",
    "gate-r": "Vesper Gate",
    "reserve-l": "Aster Reserve",
    "reserve-r": "Vesper Reserve",
    "crown-a": "Crown A",
    "crown-wall": "Crown Wall",
    "crown-b": "Crown B"
  },
  "sovereign-proto-hold": {
    "home-0": "Aster Home",
    "forge-0": "Aster Forge",
    "keep-0": "Aster Keep",
    "bridge-0": "Aster Bridge",
    "seal-0": "Aster Seal",
    "home-1": "Lyra Home",
    "forge-1": "Lyra Forge",
    "keep-1": "Lyra Keep",
    "bridge-1": "Lyra Bridge",
    "seal-1": "Lyra Seal",
    "home-2": "Vesper Home",
    "forge-2": "Vesper Forge",
    "keep-2": "Vesper Keep",
    "bridge-2": "Vesper Bridge",
    "seal-2": "Vesper Seal",
    "throne": "Throne"
  },
  "sovereign-2-a": {
    "spire": "Spire",
    "root": "Root",
    "forge": "Forge",
    "lower": "Lower",
    "signal": "Signal",
    "north-crest": "North Crest",
    "middle-wall": "Middle Wall",
    "south-crest": "South Crest",
    "rival": "Rival",
    "upper-fort": "Upper Fort",
    "west-relay": "West Relay",
    "south-forge": "South Forge"
  },
  "sovereign-2-b": {
    "core-a": "Core A",
    "forge-a": "Forge A",
    "root-a": "Root A",
    "gate-a": "Gate A",
    "wall-a": "Wall A",
    "store-a": "Store A",
    "tax-n": "Tax N",
    "spire": "Spire",
    "tax-s": "Tax S",
    "core-b": "Core B",
    "root-b": "Root B",
    "forge-b": "Forge B",
    "wall-b": "Wall B",
    "store-b": "Store B"
  },
  "sovereign-3-a": {
    "base": "Base",
    "haven": "Haven",
    "wing": "Wing",
    "low": "Low",
    "lock": "Lock",
    "crown": "Crown",
    "sceptre": "Sceptre",
    "reserve": "Reserve",
    "rival": "Rival",
    "rival-haven": "Rival Haven",
    "east-wall": "East Wall",
    "east-lock": "East Lock",
    "east-forge": "East Forge"
  },
  "sovereign-3-b": {
    "home": "Home",
    "upper": "Upper",
    "bottom": "Bottom",
    "gate": "Gate",
    "crown-amber": "Crown Amber",
    "crown-mid": "Crown Mid",
    "crown-violet": "Crown Violet",
    "amber-home": "Amber Home",
    "amber-gate": "Amber Gate",
    "amber-forge": "Amber Forge",
    "violet-home": "Violet Home",
    "violet-gate": "Violet Gate",
    "violet-forge": "Violet Forge"
  },
  "sovereign-3-c": {
    "home": "Home",
    "root": "Root",
    "north": "North",
    "south": "South",
    "middle": "Middle",
    "tribute-a": "Tribute A",
    "tribute-b": "Tribute B",
    "wall": "Wall",
    "rival": "Rival",
    "north-b": "North B",
    "south-b": "South B",
    "gate-b": "Gate B"
  },
  "sovereign-4-a": {
    "home": "Home",
    "mine": "Mine",
    "bridge": "Bridge",
    "upper-crown": "Upper Crown",
    "low-root": "Low Root",
    "low-guard": "Low Guard",
    "low-crown": "Low Crown",
    "wall": "Wall",
    "inner-crown": "Inner Crown",
    "rival": "Rival",
    "rival-keep": "Rival Keep",
    "rival-forge": "Rival Forge",
    "rival-root": "Rival Root",
    "rival-relay": "Rival Relay"
  },
  "sovereign-4-b": {
    "root": "Root",
    "forge": "Forge",
    "relay": "Relay",
    "upper-bastion": "Upper Bastion",
    "lower-store": "Lower Store",
    "switch": "Switch",
    "tithe-east": "Tithe East",
    "tithe-west": "Tithe West",
    "wall": "Wall",
    "rival": "Rival",
    "rival-root": "Rival Root",
    "rival-north": "Rival North",
    "rival-middle": "Rival Middle",
    "rival-south": "Rival South"
  },
  "sovereign-5-a": {
    "root": "Root",
    "forge": "Forge",
    "gate": "Gate",
    "reserve": "Reserve",
    "root-low": "Root Low",
    "western-crown": "Western Crown",
    "axis": "Axis",
    "center-crown": "Center Crown",
    "east-crown": "East Crown",
    "amber-root": "Amber Root",
    "amber-fort": "Amber Fort",
    "amber-forge": "Amber Forge",
    "violet-root": "Violet Root",
    "violet-forge": "Violet Forge",
    "violet-fort": "Violet Fort"
  },
  "sovereign-5-b": {
    "root": "Root",
    "upper-forge": "Upper Forge",
    "lower-root": "Lower Root",
    "narrow": "Narrow",
    "lower-bridge": "Lower Bridge",
    "switch": "Switch",
    "pass-a": "Pass A",
    "pass-b": "Pass B",
    "middle": "Middle",
    "rival": "Rival",
    "rival-root": "Rival Root",
    "rival-forge": "Rival Forge",
    "rival-store": "Rival Store",
    "rival-lock": "Rival Lock"
  },
  "sovereign-5-c": {
    "root": "Root",
    "forge": "Forge",
    "root2": "Root2",
    "depot": "Depot",
    "central-a": "Central A",
    "throne-a": "Throne A",
    "throne-b": "Throne B",
    "gate": "Gate",
    "rival": "Rival",
    "rival-forge": "Rival Forge",
    "rival-gate": "Rival Gate",
    "rival-reserve": "Rival Reserve"
  },
  "sovereign-6-a": {
    "root": "Root",
    "north-root": "North Root",
    "north-forge": "North Forge",
    "south-vault": "South Vault",
    "guard": "Guard",
    "regalia-a": "Regalia A",
    "regalia-b": "Regalia B",
    "regalia-c": "Regalia C",
    "rival-root": "Rival Root",
    "rival-low-root": "Rival Low Root",
    "rival-forge": "Rival Forge",
    "rival-guard": "Rival Guard",
    "rival-vault": "Rival Vault"
  },
  "sovereign-6-b": {
    "root-a": "Root A",
    "root-b": "Root B",
    "north": "North",
    "south": "South",
    "mid": "Mid",
    "ledger-a": "Ledger A",
    "ledger-b": "Ledger B",
    "lock": "Lock",
    "rival": "Rival",
    "rival-root": "Rival Root",
    "upper-b": "Upper B",
    "middle-b": "Middle B",
    "lower-b": "Lower B"
  },
  "sovereign-6-c": {
    "home": "Home",
    "home-north": "Home North",
    "forge": "Forge",
    "depot": "Depot",
    "gate": "Gate",
    "lower-gate": "Lower Gate",
    "throne": "Throne",
    "seal-n": "Seal N",
    "seal-s": "Seal S",
    "amber-root": "Amber Root",
    "amber-fort": "Amber Fort",
    "amber-gate": "Amber Gate",
    "violet-root": "Violet Root",
    "violet-forge": "Violet Forge",
    "violet-fort": "Violet Fort"
  }
};
