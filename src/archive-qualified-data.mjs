// Exact authored sector data; no executable rules or external references.
export const maps=[
  {
    "id": "archive-proto-circuit",
    "title": "The Living Index",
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
        "y": 35,
        "owner": "teal",
        "units": 26
      },
      {
        "id": "gate-0",
        "type": "bastion",
        "x": 300,
        "y": 165,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "forge-0",
        "type": "forge",
        "x": 715,
        "y": 165,
        "owner": null,
        "units": 12
      },
      {
        "id": "seal-0",
        "type": "relay",
        "x": 500,
        "y": 340,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "home-1",
        "type": "core",
        "x": 903,
        "y": 732,
        "owner": "copper",
        "units": 26
      },
      {
        "id": "gate-1",
        "type": "bastion",
        "x": 890,
        "y": 494,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-1",
        "type": "forge",
        "x": 683,
        "y": 854,
        "owner": null,
        "units": 12
      },
      {
        "id": "seal-1",
        "type": "relay",
        "x": 639,
        "y": 580,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "home-2",
        "type": "core",
        "x": 97,
        "y": 733,
        "owner": "violet",
        "units": 26
      },
      {
        "id": "gate-2",
        "type": "bastion",
        "x": 310,
        "y": 841,
        "owner": "violet",
        "units": 9
      },
      {
        "id": "forge-2",
        "type": "forge",
        "x": 102,
        "y": 481,
        "owner": null,
        "units": 12
      },
      {
        "id": "seal-2",
        "type": "relay",
        "x": 361,
        "y": 580,
        "owner": "violet",
        "units": 12
      },
      {
        "id": "index",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 2
      }
    ],
    "edges": [
      {
        "id": "gate-0-home-0",
        "from": "home-0",
        "to": "gate-0",
        "ticks": 70
      },
      {
        "id": "gate-0-seal-0",
        "from": "gate-0",
        "to": "seal-0",
        "ticks": 74
      },
      {
        "id": "forge-0-home-0",
        "from": "home-0",
        "to": "forge-0",
        "ticks": 81
      },
      {
        "id": "forge-0-seal-0",
        "from": "forge-0",
        "to": "seal-0",
        "ticks": 84
      },
      {
        "id": "forge-0-gate-1",
        "from": "forge-0",
        "to": "gate-1",
        "ticks": 98
      },
      {
        "id": "index-seal-0",
        "from": "seal-0",
        "to": "index",
        "ticks": 88
      },
      {
        "id": "gate-1-home-1",
        "from": "home-1",
        "to": "gate-1",
        "ticks": 70
      },
      {
        "id": "gate-1-seal-1",
        "from": "gate-1",
        "to": "seal-1",
        "ticks": 74
      },
      {
        "id": "forge-1-home-1",
        "from": "home-1",
        "to": "forge-1",
        "ticks": 81
      },
      {
        "id": "forge-1-seal-1",
        "from": "forge-1",
        "to": "seal-1",
        "ticks": 84
      },
      {
        "id": "forge-1-gate-2",
        "from": "forge-1",
        "to": "gate-2",
        "ticks": 98
      },
      {
        "id": "index-seal-1",
        "from": "seal-1",
        "to": "index",
        "ticks": 88
      },
      {
        "id": "gate-2-home-2",
        "from": "home-2",
        "to": "gate-2",
        "ticks": 70
      },
      {
        "id": "gate-2-seal-2",
        "from": "gate-2",
        "to": "seal-2",
        "ticks": 74
      },
      {
        "id": "forge-2-home-2",
        "from": "home-2",
        "to": "forge-2",
        "ticks": 81
      },
      {
        "id": "forge-2-seal-2",
        "from": "forge-2",
        "to": "seal-2",
        "ticks": 84
      },
      {
        "id": "forge-2-gate-0",
        "from": "forge-2",
        "to": "gate-0",
        "ticks": 98
      },
      {
        "id": "index-seal-2",
        "from": "seal-2",
        "to": "index",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "seal-0",
        "seal-1",
        "seal-2",
        "index"
      ],
      "scoreGoal": 155,
      "periodTicks": 20
    }
  },
  {
    "id": "archive-proto-quota",
    "title": "The Locked Volumes",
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
        "units": 27
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 27
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 140,
        "y": 930,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 860,
        "y": 930,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 130,
        "y": 55,
        "owner": null,
        "units": 11
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 870,
        "y": 55,
        "owner": null,
        "units": 11
      },
      {
        "id": "shelf-l",
        "type": "relay",
        "x": 325,
        "y": 80,
        "owner": null,
        "units": 14
      },
      {
        "id": "shelf-r",
        "type": "relay",
        "x": 675,
        "y": 80,
        "owner": null,
        "units": 14
      },
      {
        "id": "guard-l",
        "type": "bastion",
        "x": 275,
        "y": 480,
        "owner": null,
        "units": 22
      },
      {
        "id": "guard-r",
        "type": "bastion",
        "x": 725,
        "y": 480,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "store-l",
        "type": "vault",
        "x": 350,
        "y": 835,
        "owner": null,
        "units": 17
      },
      {
        "id": "store-r",
        "type": "vault",
        "x": 650,
        "y": 835,
        "owner": null,
        "units": 17
      },
      {
        "id": "folio",
        "type": "vault",
        "x": 500,
        "y": 80,
        "owner": null,
        "units": 36
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 500,
        "y": 480,
        "owner": null,
        "units": 36
      },
      {
        "id": "codex",
        "type": "vault",
        "x": 500,
        "y": 900,
        "owner": null,
        "units": 38
      }
    ],
    "edges": [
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
        "id": "guard-l-home-l",
        "from": "home-l",
        "to": "guard-l",
        "ticks": 82
      },
      {
        "id": "guard-r-home-r",
        "from": "home-r",
        "to": "guard-r",
        "ticks": 82
      },
      {
        "id": "forge-l-shelf-l",
        "from": "forge-l",
        "to": "shelf-l",
        "ticks": 76
      },
      {
        "id": "forge-r-shelf-r",
        "from": "forge-r",
        "to": "shelf-r",
        "ticks": 76
      },
      {
        "id": "folio-shelf-l",
        "from": "shelf-l",
        "to": "folio",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 46
        }
      },
      {
        "id": "folio-shelf-r",
        "from": "shelf-r",
        "to": "folio",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 46
        }
      },
      {
        "id": "guard-l-wall",
        "from": "guard-l",
        "to": "wall",
        "ticks": 85
      },
      {
        "id": "guard-r-wall",
        "from": "guard-r",
        "to": "wall",
        "ticks": 85
      },
      {
        "id": "root-l-store-l",
        "from": "root-l",
        "to": "store-l",
        "ticks": 81
      },
      {
        "id": "root-r-store-r",
        "from": "root-r",
        "to": "store-r",
        "ticks": 81
      },
      {
        "id": "codex-store-l",
        "from": "store-l",
        "to": "codex",
        "ticks": 94,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 44
        }
      },
      {
        "id": "codex-store-r",
        "from": "store-r",
        "to": "codex",
        "ticks": 94,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 44
        }
      },
      {
        "id": "guard-l-shelf-l",
        "from": "guard-l",
        "to": "shelf-l",
        "ticks": 88
      },
      {
        "id": "guard-r-shelf-r",
        "from": "guard-r",
        "to": "shelf-r",
        "ticks": 88
      },
      {
        "id": "guard-l-store-l",
        "from": "guard-l",
        "to": "store-l",
        "ticks": 88
      },
      {
        "id": "guard-r-store-r",
        "from": "guard-r",
        "to": "store-r",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "folio",
        "codex"
      ],
      "scoreGoal": 88,
      "minGarrison": 12,
      "siteGoals": {
        "folio": 44,
        "codex": 44
      }
    }
  },
  {
    "id": "archive-proto-hold",
    "title": "The Three Lost Pages",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 45,
        "y": 450,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 955,
        "y": 450,
        "owner": "copper",
        "units": 29
      },
      {
        "id": "spare-l",
        "type": "core",
        "x": 100,
        "y": 935,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "spare-r",
        "type": "core",
        "x": 900,
        "y": 935,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 170,
        "y": 65,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 830,
        "y": 65,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "cut-l",
        "type": "relay",
        "x": 220,
        "y": 450,
        "owner": null,
        "units": 13
      },
      {
        "id": "cut-r",
        "type": "relay",
        "x": 780,
        "y": 450,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "north-l",
        "type": "bastion",
        "x": 350,
        "y": 105,
        "owner": null,
        "units": 22
      },
      {
        "id": "north-r",
        "type": "bastion",
        "x": 650,
        "y": 105,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "south-l",
        "type": "vault",
        "x": 350,
        "y": 840,
        "owner": null,
        "units": 18
      },
      {
        "id": "south-r",
        "type": "vault",
        "x": 650,
        "y": 840,
        "owner": null,
        "units": 18
      },
      {
        "id": "page-a",
        "type": "relay",
        "x": 500,
        "y": 80,
        "owner": null,
        "units": 31
      },
      {
        "id": "page-b",
        "type": "relay",
        "x": 500,
        "y": 465,
        "owner": null,
        "units": 31
      },
      {
        "id": "page-c",
        "type": "relay",
        "x": 500,
        "y": 920,
        "owner": null,
        "units": 31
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
        "id": "home-l-spare-l",
        "from": "home-l",
        "to": "spare-l",
        "ticks": 87
      },
      {
        "id": "home-r-spare-r",
        "from": "home-r",
        "to": "spare-r",
        "ticks": 87
      },
      {
        "id": "cut-l-home-l",
        "from": "home-l",
        "to": "cut-l",
        "ticks": 75
      },
      {
        "id": "cut-r-home-r",
        "from": "home-r",
        "to": "cut-r",
        "ticks": 75
      },
      {
        "id": "forge-l-north-l",
        "from": "forge-l",
        "to": "north-l",
        "ticks": 82
      },
      {
        "id": "forge-r-north-r",
        "from": "forge-r",
        "to": "north-r",
        "ticks": 82
      },
      {
        "id": "north-l-page-a",
        "from": "north-l",
        "to": "page-a",
        "ticks": 88
      },
      {
        "id": "north-r-page-a",
        "from": "north-r",
        "to": "page-a",
        "ticks": 88
      },
      {
        "id": "cut-l-page-b",
        "from": "cut-l",
        "to": "page-b",
        "ticks": 88
      },
      {
        "id": "cut-r-page-b",
        "from": "cut-r",
        "to": "page-b",
        "ticks": 88
      },
      {
        "id": "south-l-spare-l",
        "from": "spare-l",
        "to": "south-l",
        "ticks": 81
      },
      {
        "id": "south-r-spare-r",
        "from": "spare-r",
        "to": "south-r",
        "ticks": 81
      },
      {
        "id": "page-c-south-l",
        "from": "south-l",
        "to": "page-c",
        "ticks": 88
      },
      {
        "id": "page-c-south-r",
        "from": "south-r",
        "to": "page-c",
        "ticks": 88
      },
      {
        "id": "cut-l-north-l",
        "from": "north-l",
        "to": "cut-l",
        "ticks": 86
      },
      {
        "id": "cut-r-north-r",
        "from": "north-r",
        "to": "cut-r",
        "ticks": 86
      },
      {
        "id": "cut-l-south-l",
        "from": "south-l",
        "to": "cut-l",
        "ticks": 88
      },
      {
        "id": "cut-r-south-r",
        "from": "south-r",
        "to": "cut-r",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "page-a",
        "page-b",
        "page-c"
      ],
      "ticks": 450
    }
  },
  {
    "id": "archive-2-a",
    "title": "The Unwritten Vaults",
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
        "id": "root-l",
        "type": "core",
        "x": 50,
        "y": 940,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 950,
        "y": 940,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 140,
        "y": 55,
        "owner": null,
        "units": 11
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 860,
        "y": 55,
        "owner": null,
        "units": 11
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 325,
        "y": 95,
        "owner": null,
        "units": 14
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 675,
        "y": 95,
        "owner": null,
        "units": 14
      },
      {
        "id": "gate-l",
        "type": "bastion",
        "x": 275,
        "y": 500,
        "owner": null,
        "units": 21
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 725,
        "y": 500,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "south-l",
        "type": "vault",
        "x": 350,
        "y": 875,
        "owner": null,
        "units": 18
      },
      {
        "id": "south-r",
        "type": "vault",
        "x": 650,
        "y": 875,
        "owner": null,
        "units": 18
      },
      {
        "id": "margin",
        "type": "vault",
        "x": 500,
        "y": 110,
        "owner": null,
        "units": 35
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
        "id": "well",
        "type": "vault",
        "x": 500,
        "y": 895,
        "owner": null,
        "units": 37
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
        "id": "gate-l-home-l",
        "from": "home-l",
        "to": "gate-l",
        "ticks": 84
      },
      {
        "id": "gate-r-home-r",
        "from": "home-r",
        "to": "gate-r",
        "ticks": 84
      },
      {
        "id": "forge-l-north-l",
        "from": "forge-l",
        "to": "north-l",
        "ticks": 78
      },
      {
        "id": "forge-r-north-r",
        "from": "forge-r",
        "to": "north-r",
        "ticks": 78
      },
      {
        "id": "margin-north-l",
        "from": "north-l",
        "to": "margin",
        "ticks": 92,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "margin-north-r",
        "from": "north-r",
        "to": "margin",
        "ticks": 92,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "root-l-south-l",
        "from": "root-l",
        "to": "south-l",
        "ticks": 82
      },
      {
        "id": "root-r-south-r",
        "from": "root-r",
        "to": "south-r",
        "ticks": 82
      },
      {
        "id": "south-l-well",
        "from": "south-l",
        "to": "well",
        "ticks": 92,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 42
        }
      },
      {
        "id": "south-r-well",
        "from": "south-r",
        "to": "well",
        "ticks": 92,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 42
        }
      },
      {
        "id": "gate-l-wall",
        "from": "gate-l",
        "to": "wall",
        "ticks": 84
      },
      {
        "id": "gate-r-wall",
        "from": "gate-r",
        "to": "wall",
        "ticks": 84
      },
      {
        "id": "gate-l-south-l",
        "from": "gate-l",
        "to": "south-l",
        "ticks": 85
      },
      {
        "id": "gate-r-south-r",
        "from": "gate-r",
        "to": "south-r",
        "ticks": 85
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "margin",
        "well"
      ],
      "siteGoals": {
        "margin": 46,
        "well": 46
      },
      "scoreGoal": 92,
      "minGarrison": 12
    }
  },
  {
    "id": "archive-2-b",
    "title": "Pages in Exile",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 15,
        "y": 55,
        "owner": "teal",
        "units": 26
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 985,
        "y": 55,
        "owner": "copper",
        "units": 26
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 150,
        "y": 950,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 850,
        "y": 950,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 80,
        "y": 515,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 920,
        "y": 515,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "north-l",
        "type": "bastion",
        "x": 330,
        "y": 100,
        "owner": null,
        "units": 22
      },
      {
        "id": "north-r",
        "type": "bastion",
        "x": 670,
        "y": 100,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "bridge-l",
        "type": "relay",
        "x": 305,
        "y": 510,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-r",
        "type": "relay",
        "x": 695,
        "y": 510,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "lower-l",
        "type": "vault",
        "x": 340,
        "y": 830,
        "owner": null,
        "units": 18
      },
      {
        "id": "lower-r",
        "type": "vault",
        "x": 660,
        "y": 830,
        "owner": null,
        "units": 18
      },
      {
        "id": "page-a",
        "type": "bastion",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 38
      },
      {
        "id": "page-b",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 28
      },
      {
        "id": "page-c",
        "type": "relay",
        "x": 500,
        "y": 900,
        "owner": null,
        "units": 29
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
        "ticks": 84
      },
      {
        "id": "forge-r-root-r",
        "from": "root-r",
        "to": "forge-r",
        "ticks": 84
      },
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
        "id": "bridge-l-forge-l",
        "from": "forge-l",
        "to": "bridge-l",
        "ticks": 84
      },
      {
        "id": "bridge-r-forge-r",
        "from": "forge-r",
        "to": "bridge-r",
        "ticks": 84
      },
      {
        "id": "lower-l-root-l",
        "from": "root-l",
        "to": "lower-l",
        "ticks": 82
      },
      {
        "id": "lower-r-root-r",
        "from": "root-r",
        "to": "lower-r",
        "ticks": 82
      },
      {
        "id": "north-l-page-a",
        "from": "north-l",
        "to": "page-a",
        "ticks": 90
      },
      {
        "id": "north-r-page-a",
        "from": "north-r",
        "to": "page-a",
        "ticks": 90
      },
      {
        "id": "bridge-l-page-b",
        "from": "bridge-l",
        "to": "page-b",
        "ticks": 91
      },
      {
        "id": "bridge-r-page-b",
        "from": "bridge-r",
        "to": "page-b",
        "ticks": 91
      },
      {
        "id": "lower-l-page-c",
        "from": "lower-l",
        "to": "page-c",
        "ticks": 87
      },
      {
        "id": "lower-r-page-c",
        "from": "lower-r",
        "to": "page-c",
        "ticks": 87
      },
      {
        "id": "bridge-l-north-l",
        "from": "north-l",
        "to": "bridge-l",
        "ticks": 83
      },
      {
        "id": "bridge-r-north-r",
        "from": "north-r",
        "to": "bridge-r",
        "ticks": 83
      },
      {
        "id": "bridge-l-lower-l",
        "from": "lower-l",
        "to": "bridge-l",
        "ticks": 83
      },
      {
        "id": "bridge-r-lower-r",
        "from": "lower-r",
        "to": "bridge-r",
        "ticks": 83
      },
      {
        "id": "page-a-page-b",
        "from": "page-a",
        "to": "page-b",
        "ticks": 90
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "page-a",
        "page-c"
      ],
      "ticks": 700
    }
  },
  {
    "id": "archive-3-a",
    "title": "Catalogue of the Broken Lines",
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
        "units": 31
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 500,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 0,
        "y": 0,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 1000,
        "y": 0,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "south-l",
        "type": "relay",
        "x": 0,
        "y": 1000,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "south-r",
        "type": "relay",
        "x": 1000,
        "y": 1000,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "ncut-l",
        "type": "bastion",
        "x": 250,
        "y": 100,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "ncut-r",
        "type": "bastion",
        "x": 750,
        "y": 100,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "pivot-l",
        "type": "forge",
        "x": 240,
        "y": 500,
        "owner": null,
        "units": 12
      },
      {
        "id": "pivot-r",
        "type": "forge",
        "x": 760,
        "y": 500,
        "owner": null,
        "units": 12
      },
      {
        "id": "scut-l",
        "type": "vault",
        "x": 250,
        "y": 900,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "scut-r",
        "type": "vault",
        "x": 750,
        "y": 900,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "nindex",
        "type": "relay",
        "x": 500,
        "y": 80,
        "owner": null,
        "units": 26
      },
      {
        "id": "hub",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 34
      },
      {
        "id": "sindex",
        "type": "relay",
        "x": 500,
        "y": 920,
        "owner": null,
        "units": 26
      }
    ],
    "edges": [
      {
        "id": "home-l-pivot-l",
        "from": "home-l",
        "to": "pivot-l",
        "ticks": 83
      },
      {
        "id": "home-r-pivot-r",
        "from": "home-r",
        "to": "pivot-r",
        "ticks": 83
      },
      {
        "id": "ncut-l-north-l",
        "from": "north-l",
        "to": "ncut-l",
        "ticks": 89
      },
      {
        "id": "ncut-r-north-r",
        "from": "north-r",
        "to": "ncut-r",
        "ticks": 89
      },
      {
        "id": "scut-l-south-l",
        "from": "south-l",
        "to": "scut-l",
        "ticks": 86
      },
      {
        "id": "scut-r-south-r",
        "from": "south-r",
        "to": "scut-r",
        "ticks": 86
      },
      {
        "id": "ncut-l-nindex",
        "from": "ncut-l",
        "to": "nindex",
        "ticks": 92
      },
      {
        "id": "ncut-r-nindex",
        "from": "ncut-r",
        "to": "nindex",
        "ticks": 92
      },
      {
        "id": "scut-l-sindex",
        "from": "scut-l",
        "to": "sindex",
        "ticks": 92
      },
      {
        "id": "scut-r-sindex",
        "from": "scut-r",
        "to": "sindex",
        "ticks": 92
      },
      {
        "id": "hub-pivot-l",
        "from": "pivot-l",
        "to": "hub",
        "ticks": 86
      },
      {
        "id": "hub-pivot-r",
        "from": "pivot-r",
        "to": "hub",
        "ticks": 86
      },
      {
        "id": "ncut-l-pivot-l",
        "from": "ncut-l",
        "to": "pivot-l",
        "ticks": 85
      },
      {
        "id": "ncut-r-pivot-r",
        "from": "ncut-r",
        "to": "pivot-r",
        "ticks": 85
      },
      {
        "id": "pivot-l-scut-l",
        "from": "scut-l",
        "to": "pivot-l",
        "ticks": 87
      },
      {
        "id": "pivot-r-scut-r",
        "from": "scut-r",
        "to": "pivot-r",
        "ticks": 87
      },
      {
        "id": "hub-nindex",
        "from": "nindex",
        "to": "hub",
        "ticks": 86
      },
      {
        "id": "hub-sindex",
        "from": "sindex",
        "to": "hub",
        "ticks": 86
      },
      {
        "id": "home-l-ncut-l",
        "from": "home-l",
        "to": "ncut-l",
        "ticks": 82
      },
      {
        "id": "home-l-scut-l",
        "from": "home-l",
        "to": "scut-l",
        "ticks": 82
      },
      {
        "id": "home-r-ncut-r",
        "from": "home-r",
        "to": "ncut-r",
        "ticks": 82
      },
      {
        "id": "home-r-scut-r",
        "from": "home-r",
        "to": "scut-r",
        "ticks": 82
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "north-l",
        "north-r",
        "south-l",
        "south-r",
        "nindex",
        "sindex"
      ],
      "scoreGoal": 195,
      "periodTicks": 20
    }
  },
  {
    "id": "archive-3-b",
    "title": "Ink and Stone",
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
        "units": 27
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 965,
        "y": 500,
        "owner": "copper",
        "units": 27
      },
      {
        "id": "vault-l",
        "type": "vault",
        "x": 60,
        "y": 900,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "vault-r",
        "type": "vault",
        "x": 940,
        "y": 900,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "roof-l",
        "type": "forge",
        "x": 140,
        "y": 60,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "roof-r",
        "type": "forge",
        "x": 860,
        "y": 60,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "ridge-l",
        "type": "bastion",
        "x": 335,
        "y": 100,
        "owner": null,
        "units": 21
      },
      {
        "id": "ridge-r",
        "type": "bastion",
        "x": 665,
        "y": 100,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "bridge-l",
        "type": "relay",
        "x": 245,
        "y": 500,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-r",
        "type": "relay",
        "x": 755,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "foot-l",
        "type": "relay",
        "x": 350,
        "y": 850,
        "owner": null,
        "units": 13
      },
      {
        "id": "foot-r",
        "type": "relay",
        "x": 650,
        "y": 850,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "obelisk",
        "type": "bastion",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 38
      },
      {
        "id": "ink",
        "type": "vault",
        "x": 500,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "stone",
        "type": "bastion",
        "x": 500,
        "y": 885,
        "owner": null,
        "units": 35
      }
    ],
    "edges": [
      {
        "id": "home-l-vault-l",
        "from": "home-l",
        "to": "vault-l",
        "ticks": 76
      },
      {
        "id": "home-r-vault-r",
        "from": "home-r",
        "to": "vault-r",
        "ticks": 76
      },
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
        "id": "ridge-l-roof-l",
        "from": "roof-l",
        "to": "ridge-l",
        "ticks": 84
      },
      {
        "id": "ridge-r-roof-r",
        "from": "roof-r",
        "to": "ridge-r",
        "ticks": 84
      },
      {
        "id": "bridge-l-home-l",
        "from": "home-l",
        "to": "bridge-l",
        "ticks": 82
      },
      {
        "id": "bridge-r-home-r",
        "from": "home-r",
        "to": "bridge-r",
        "ticks": 82
      },
      {
        "id": "foot-l-vault-l",
        "from": "vault-l",
        "to": "foot-l",
        "ticks": 86
      },
      {
        "id": "foot-r-vault-r",
        "from": "vault-r",
        "to": "foot-r",
        "ticks": 86
      },
      {
        "id": "obelisk-ridge-l",
        "from": "ridge-l",
        "to": "obelisk",
        "ticks": 92
      },
      {
        "id": "obelisk-ridge-r",
        "from": "ridge-r",
        "to": "obelisk",
        "ticks": 92
      },
      {
        "id": "bridge-l-ink",
        "from": "bridge-l",
        "to": "ink",
        "ticks": 86
      },
      {
        "id": "bridge-r-ink",
        "from": "bridge-r",
        "to": "ink",
        "ticks": 86
      },
      {
        "id": "foot-l-stone",
        "from": "foot-l",
        "to": "stone",
        "ticks": 86
      },
      {
        "id": "foot-r-stone",
        "from": "foot-r",
        "to": "stone",
        "ticks": 86
      },
      {
        "id": "bridge-l-ridge-l",
        "from": "ridge-l",
        "to": "bridge-l",
        "ticks": 82
      },
      {
        "id": "bridge-r-ridge-r",
        "from": "ridge-r",
        "to": "bridge-r",
        "ticks": 82
      },
      {
        "id": "bridge-l-foot-l",
        "from": "foot-l",
        "to": "bridge-l",
        "ticks": 82
      },
      {
        "id": "bridge-r-foot-r",
        "from": "foot-r",
        "to": "bridge-r",
        "ticks": 82
      },
      {
        "id": "ink-stone",
        "from": "ink",
        "to": "stone",
        "ticks": 92
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "obelisk",
        "ink"
      ],
      "ticks": 650
    }
  },
  {
    "id": "archive-4-a",
    "title": "The Palimpsest",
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
        "units": 29
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 29
      },
      {
        "id": "north-l",
        "type": "forge",
        "x": 120,
        "y": 30,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "north-r",
        "type": "forge",
        "x": 880,
        "y": 30,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "seal-l",
        "type": "relay",
        "x": 350,
        "y": 85,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "seal-r",
        "type": "relay",
        "x": 650,
        "y": 85,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "cut-l",
        "type": "bastion",
        "x": 245,
        "y": 495,
        "owner": null,
        "units": 19
      },
      {
        "id": "cut-r",
        "type": "bastion",
        "x": 755,
        "y": 495,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "south-l",
        "type": "vault",
        "x": 120,
        "y": 945,
        "owner": null,
        "units": 15
      },
      {
        "id": "south-r",
        "type": "vault",
        "x": 880,
        "y": 945,
        "owner": null,
        "units": 15
      },
      {
        "id": "arch-l",
        "type": "relay",
        "x": 350,
        "y": 895,
        "owner": null,
        "units": 14
      },
      {
        "id": "arch-r",
        "type": "relay",
        "x": 650,
        "y": 895,
        "owner": null,
        "units": 14
      },
      {
        "id": "rewrite",
        "type": "relay",
        "x": 500,
        "y": 90,
        "owner": null,
        "units": 28
      },
      {
        "id": "copy",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 30
      },
      {
        "id": "lower",
        "type": "bastion",
        "x": 500,
        "y": 900,
        "owner": null,
        "units": 34
      }
    ],
    "edges": [
      {
        "id": "home-l-north-l",
        "from": "home-l",
        "to": "north-l",
        "ticks": 74
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 74
      },
      {
        "id": "home-l-south-l",
        "from": "home-l",
        "to": "south-l",
        "ticks": 79
      },
      {
        "id": "home-r-south-r",
        "from": "home-r",
        "to": "south-r",
        "ticks": 79
      },
      {
        "id": "cut-l-home-l",
        "from": "home-l",
        "to": "cut-l",
        "ticks": 85
      },
      {
        "id": "cut-r-home-r",
        "from": "home-r",
        "to": "cut-r",
        "ticks": 85
      },
      {
        "id": "cut-l-north-l",
        "from": "north-l",
        "to": "cut-l",
        "ticks": 83
      },
      {
        "id": "cut-r-north-r",
        "from": "north-r",
        "to": "cut-r",
        "ticks": 83
      },
      {
        "id": "cut-l-seal-l",
        "from": "cut-l",
        "to": "seal-l",
        "ticks": 85
      },
      {
        "id": "cut-r-seal-r",
        "from": "cut-r",
        "to": "seal-r",
        "ticks": 85
      },
      {
        "id": "rewrite-seal-l",
        "from": "seal-l",
        "to": "rewrite",
        "ticks": 85
      },
      {
        "id": "rewrite-seal-r",
        "from": "seal-r",
        "to": "rewrite",
        "ticks": 85
      },
      {
        "id": "copy-cut-l",
        "from": "cut-l",
        "to": "copy",
        "ticks": 90
      },
      {
        "id": "copy-cut-r",
        "from": "cut-r",
        "to": "copy",
        "ticks": 90
      },
      {
        "id": "arch-l-south-l",
        "from": "south-l",
        "to": "arch-l",
        "ticks": 86
      },
      {
        "id": "arch-r-south-r",
        "from": "south-r",
        "to": "arch-r",
        "ticks": 86
      },
      {
        "id": "arch-l-lower",
        "from": "arch-l",
        "to": "lower",
        "ticks": 86
      },
      {
        "id": "arch-r-lower",
        "from": "arch-r",
        "to": "lower",
        "ticks": 86
      },
      {
        "id": "arch-l-cut-l",
        "from": "cut-l",
        "to": "arch-l",
        "ticks": 84
      },
      {
        "id": "arch-r-cut-r",
        "from": "cut-r",
        "to": "arch-r",
        "ticks": 84
      },
      {
        "id": "copy-rewrite",
        "from": "rewrite",
        "to": "copy",
        "ticks": 86
      },
      {
        "id": "copy-lower",
        "from": "copy",
        "to": "lower",
        "ticks": 91
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "seal-l",
        "seal-r",
        "rewrite",
        "copy"
      ],
      "scoreGoal": 140,
      "periodTicks": 20
    }
  },
  {
    "id": "archive-4-b",
    "title": "The Restored Folios",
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
        "y": 80,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 80,
        "y": 920,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 220,
        "y": 100,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "pivot-l",
        "type": "relay",
        "x": 180,
        "y": 500,
        "owner": null,
        "units": 11
      },
      {
        "id": "store-l",
        "type": "vault",
        "x": 310,
        "y": 860,
        "owner": null,
        "units": 16
      },
      {
        "id": "folio-a",
        "type": "vault",
        "x": 500,
        "y": 120,
        "owner": null,
        "units": 35
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 33
      },
      {
        "id": "folio-b",
        "type": "vault",
        "x": 500,
        "y": 910,
        "owner": null,
        "units": 37
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 965,
        "y": 480,
        "owner": "copper",
        "units": 28
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 925,
        "y": 25,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 735,
        "y": 100,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "relay-r",
        "type": "relay",
        "x": 760,
        "y": 515,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 760,
        "y": 900,
        "owner": "copper",
        "units": 12
      }
    ],
    "edges": [
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 72
      },
      {
        "id": "folio-a-forge-l",
        "from": "forge-l",
        "to": "folio-a",
        "ticks": 112,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      },
      {
        "id": "forge-l-pivot-l",
        "from": "forge-l",
        "to": "pivot-l",
        "ticks": 85
      },
      {
        "id": "pivot-l-root-l",
        "from": "root-l",
        "to": "pivot-l",
        "ticks": 93
      },
      {
        "id": "root-l-store-l",
        "from": "root-l",
        "to": "store-l",
        "ticks": 68
      },
      {
        "id": "folio-b-store-l",
        "from": "store-l",
        "to": "folio-b",
        "ticks": 91
      },
      {
        "id": "pivot-l-wall",
        "from": "pivot-l",
        "to": "wall",
        "ticks": 95
      },
      {
        "id": "pivot-l-store-l",
        "from": "pivot-l",
        "to": "store-l",
        "ticks": 82
      },
      {
        "id": "home-r-relay-r",
        "from": "home-r",
        "to": "relay-r",
        "ticks": 58
      },
      {
        "id": "gate-r-root-r",
        "from": "root-r",
        "to": "gate-r",
        "ticks": 68
      },
      {
        "id": "home-r-reserve-r",
        "from": "home-r",
        "to": "reserve-r",
        "ticks": 82
      },
      {
        "id": "folio-a-gate-r",
        "from": "gate-r",
        "to": "folio-a",
        "ticks": 82
      },
      {
        "id": "gate-r-relay-r",
        "from": "gate-r",
        "to": "relay-r",
        "ticks": 80
      },
      {
        "id": "relay-r-wall",
        "from": "relay-r",
        "to": "wall",
        "ticks": 88
      },
      {
        "id": "relay-r-reserve-r",
        "from": "relay-r",
        "to": "reserve-r",
        "ticks": 74
      },
      {
        "id": "folio-b-reserve-r",
        "from": "reserve-r",
        "to": "folio-b",
        "ticks": 97,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 44
        }
      },
      {
        "id": "home-r-root-r",
        "from": "home-r",
        "to": "root-r",
        "ticks": 100
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "folio-a",
        "folio-b"
      ],
      "scoreGoal": 90,
      "minGarrison": 12,
      "siteGoals": {
        "folio-a": 45,
        "folio-b": 45
      }
    }
  },
  {
    "id": "archive-5-a",
    "title": "The Memory Chamber",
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
        "units": 27
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 965,
        "y": 520,
        "owner": "copper",
        "units": 27
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 75,
        "y": 940,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 925,
        "y": 940,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 160,
        "y": 55,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 840,
        "y": 55,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 345,
        "y": 85,
        "owner": null,
        "units": 15
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 655,
        "y": 85,
        "owner": null,
        "units": 15
      },
      {
        "id": "gate-l",
        "type": "bastion",
        "x": 270,
        "y": 520,
        "owner": null,
        "units": 21
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 730,
        "y": 520,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "reserve-l",
        "type": "vault",
        "x": 345,
        "y": 860,
        "owner": null,
        "units": 18
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 655,
        "y": 860,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "lumen",
        "type": "relay",
        "x": 500,
        "y": 95,
        "owner": null,
        "units": 24
      },
      {
        "id": "memory",
        "type": "vault",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 38
      },
      {
        "id": "shade",
        "type": "bastion",
        "x": 500,
        "y": 895,
        "owner": null,
        "units": 34
      }
    ],
    "edges": [
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 79
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 79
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
        "ticks": 82
      },
      {
        "id": "gate-r-home-r",
        "from": "home-r",
        "to": "gate-r",
        "ticks": 82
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
        "id": "lumen-north-l",
        "from": "north-l",
        "to": "lumen",
        "ticks": 99,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 44
        }
      },
      {
        "id": "lumen-north-r",
        "from": "north-r",
        "to": "lumen",
        "ticks": 99,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 44
        }
      },
      {
        "id": "gate-l-memory",
        "from": "gate-l",
        "to": "memory",
        "ticks": 90
      },
      {
        "id": "gate-r-memory",
        "from": "gate-r",
        "to": "memory",
        "ticks": 90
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
        "id": "reserve-l-shade",
        "from": "reserve-l",
        "to": "shade",
        "ticks": 88
      },
      {
        "id": "reserve-r-shade",
        "from": "reserve-r",
        "to": "shade",
        "ticks": 88
      },
      {
        "id": "gate-l-north-l",
        "from": "north-l",
        "to": "gate-l",
        "ticks": 82
      },
      {
        "id": "gate-r-north-r",
        "from": "north-r",
        "to": "gate-r",
        "ticks": 82
      },
      {
        "id": "gate-l-reserve-l",
        "from": "reserve-l",
        "to": "gate-l",
        "ticks": 81
      },
      {
        "id": "gate-r-reserve-r",
        "from": "reserve-r",
        "to": "gate-r",
        "ticks": 81
      },
      {
        "id": "lumen-memory",
        "from": "lumen",
        "to": "memory",
        "ticks": 86
      },
      {
        "id": "memory-shade",
        "from": "shade",
        "to": "memory",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "memory"
      ],
      "scoreGoal": 100,
      "minGarrison": 14
    }
  },
  {
    "id": "archive-5-b",
    "title": "The Broken Shelves",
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
        "id": "root-l",
        "type": "core",
        "x": 150,
        "y": 920,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 850,
        "y": 920,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 150,
        "y": 55,
        "owner": null,
        "units": 10
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 850,
        "y": 55,
        "owner": null,
        "units": 10
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 350,
        "y": 85,
        "owner": null,
        "units": 14
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 650,
        "y": 85,
        "owner": null,
        "units": 14
      },
      {
        "id": "wall-l",
        "type": "bastion",
        "x": 280,
        "y": 500,
        "owner": null,
        "units": 19
      },
      {
        "id": "wall-r",
        "type": "bastion",
        "x": 720,
        "y": 500,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "reserve-l",
        "type": "vault",
        "x": 350,
        "y": 855,
        "owner": null,
        "units": 18
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 650,
        "y": 855,
        "owner": null,
        "units": 18
      },
      {
        "id": "shelf-a",
        "type": "relay",
        "x": 500,
        "y": 90,
        "owner": null,
        "units": 29
      },
      {
        "id": "shelf-b",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 29
      },
      {
        "id": "shelf-c",
        "type": "relay",
        "x": 500,
        "y": 890,
        "owner": null,
        "units": 29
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
        "id": "forge-l-north-l",
        "from": "forge-l",
        "to": "north-l",
        "ticks": 88
      },
      {
        "id": "forge-r-north-r",
        "from": "forge-r",
        "to": "north-r",
        "ticks": 88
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
        "id": "home-l-wall-l",
        "from": "home-l",
        "to": "wall-l",
        "ticks": 81
      },
      {
        "id": "home-r-wall-r",
        "from": "home-r",
        "to": "wall-r",
        "ticks": 81
      },
      {
        "id": "reserve-l-root-l",
        "from": "root-l",
        "to": "reserve-l",
        "ticks": 82
      },
      {
        "id": "reserve-r-root-r",
        "from": "root-r",
        "to": "reserve-r",
        "ticks": 82
      },
      {
        "id": "north-l-shelf-a",
        "from": "north-l",
        "to": "shelf-a",
        "ticks": 89
      },
      {
        "id": "north-r-shelf-a",
        "from": "north-r",
        "to": "shelf-a",
        "ticks": 89
      },
      {
        "id": "reserve-l-shelf-c",
        "from": "reserve-l",
        "to": "shelf-c",
        "ticks": 88
      },
      {
        "id": "reserve-r-shelf-c",
        "from": "reserve-r",
        "to": "shelf-c",
        "ticks": 88
      },
      {
        "id": "north-l-wall-l",
        "from": "north-l",
        "to": "wall-l",
        "ticks": 81
      },
      {
        "id": "north-r-wall-r",
        "from": "north-r",
        "to": "wall-r",
        "ticks": 81
      },
      {
        "id": "reserve-l-wall-l",
        "from": "wall-l",
        "to": "reserve-l",
        "ticks": 81
      },
      {
        "id": "reserve-r-wall-r",
        "from": "wall-r",
        "to": "reserve-r",
        "ticks": 81
      },
      {
        "id": "shelf-a-shelf-b",
        "from": "shelf-a",
        "to": "shelf-b",
        "ticks": 86
      },
      {
        "id": "shelf-b-shelf-c",
        "from": "shelf-b",
        "to": "shelf-c",
        "ticks": 86
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "shelf-a",
        "shelf-b",
        "shelf-c"
      ],
      "scoreGoal": 125,
      "periodTicks": 20
    }
  },
  {
    "id": "archive-5-c",
    "title": "The Memory Seal",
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
        "y": 75,
        "owner": "teal",
        "units": 27
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 1000,
        "y": 75,
        "owner": "copper",
        "units": 27
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 105,
        "y": 935,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 895,
        "y": 935,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 115,
        "y": 495,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 885,
        "y": 495,
        "owner": "copper",
        "units": 8
      },
      {
        "id": "north-l",
        "type": "bastion",
        "x": 335,
        "y": 80,
        "owner": null,
        "units": 22
      },
      {
        "id": "north-r",
        "type": "bastion",
        "x": 665,
        "y": 80,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "bridge-l",
        "type": "relay",
        "x": 265,
        "y": 475,
        "owner": null,
        "units": 14
      },
      {
        "id": "bridge-r",
        "type": "relay",
        "x": 735,
        "y": 475,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "south-l",
        "type": "vault",
        "x": 355,
        "y": 835,
        "owner": null,
        "units": 18
      },
      {
        "id": "south-r",
        "type": "vault",
        "x": 645,
        "y": 835,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "seal",
        "type": "bastion",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 40
      },
      {
        "id": "echo",
        "type": "relay",
        "x": 500,
        "y": 480,
        "owner": null,
        "units": 31
      },
      {
        "id": "vault",
        "type": "vault",
        "x": 500,
        "y": 895,
        "owner": null,
        "units": 38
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
        "ticks": 82
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 82
      },
      {
        "id": "bridge-l-forge-l",
        "from": "forge-l",
        "to": "bridge-l",
        "ticks": 80
      },
      {
        "id": "bridge-r-forge-r",
        "from": "forge-r",
        "to": "bridge-r",
        "ticks": 80
      },
      {
        "id": "root-l-south-l",
        "from": "root-l",
        "to": "south-l",
        "ticks": 86
      },
      {
        "id": "root-r-south-r",
        "from": "root-r",
        "to": "south-r",
        "ticks": 86
      },
      {
        "id": "north-l-seal",
        "from": "north-l",
        "to": "seal",
        "ticks": 90
      },
      {
        "id": "north-r-seal",
        "from": "north-r",
        "to": "seal",
        "ticks": 90
      },
      {
        "id": "bridge-l-echo",
        "from": "bridge-l",
        "to": "echo",
        "ticks": 89
      },
      {
        "id": "bridge-r-echo",
        "from": "bridge-r",
        "to": "echo",
        "ticks": 89
      },
      {
        "id": "south-l-vault",
        "from": "south-l",
        "to": "vault",
        "ticks": 86
      },
      {
        "id": "south-r-vault",
        "from": "south-r",
        "to": "vault",
        "ticks": 86
      },
      {
        "id": "bridge-l-north-l",
        "from": "north-l",
        "to": "bridge-l",
        "ticks": 83
      },
      {
        "id": "bridge-r-north-r",
        "from": "north-r",
        "to": "bridge-r",
        "ticks": 83
      },
      {
        "id": "bridge-l-south-l",
        "from": "south-l",
        "to": "bridge-l",
        "ticks": 82
      },
      {
        "id": "bridge-r-south-r",
        "from": "south-r",
        "to": "bridge-r",
        "ticks": 82
      },
      {
        "id": "echo-vault",
        "from": "echo",
        "to": "vault",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "seal",
        "vault"
      ],
      "ticks": 700
    }
  },
  {
    "id": "archive-6-a",
    "title": "The Last Catalogue",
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
        "units": 27
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 27
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 130,
        "y": 930,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 870,
        "y": 930,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 145,
        "y": 55,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 855,
        "y": 55,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "north-l",
        "type": "relay",
        "x": 345,
        "y": 90,
        "owner": null,
        "units": 16
      },
      {
        "id": "north-r",
        "type": "relay",
        "x": 655,
        "y": 90,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "gate-l",
        "type": "bastion",
        "x": 255,
        "y": 480,
        "owner": null,
        "units": 20
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 745,
        "y": 480,
        "owner": null,
        "units": 20
      },
      {
        "id": "south-l",
        "type": "relay",
        "x": 345,
        "y": 860,
        "owner": null,
        "units": 15
      },
      {
        "id": "south-r",
        "type": "relay",
        "x": 655,
        "y": 860,
        "owner": null,
        "units": 15
      },
      {
        "id": "index-a",
        "type": "relay",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 30
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 38
      },
      {
        "id": "index-b",
        "type": "relay",
        "x": 500,
        "y": 890,
        "owner": null,
        "units": 30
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
        "ticks": 84
      },
      {
        "id": "home-r-root-r",
        "from": "home-r",
        "to": "root-r",
        "ticks": 84
      },
      {
        "id": "gate-l-home-l",
        "from": "home-l",
        "to": "gate-l",
        "ticks": 84
      },
      {
        "id": "gate-r-home-r",
        "from": "home-r",
        "to": "gate-r",
        "ticks": 84
      },
      {
        "id": "forge-l-north-l",
        "from": "forge-l",
        "to": "north-l",
        "ticks": 86
      },
      {
        "id": "forge-r-north-r",
        "from": "forge-r",
        "to": "north-r",
        "ticks": 86
      },
      {
        "id": "root-l-south-l",
        "from": "root-l",
        "to": "south-l",
        "ticks": 82
      },
      {
        "id": "root-r-south-r",
        "from": "root-r",
        "to": "south-r",
        "ticks": 82
      },
      {
        "id": "index-a-north-l",
        "from": "north-l",
        "to": "index-a",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 43
        }
      },
      {
        "id": "index-a-north-r",
        "from": "north-r",
        "to": "index-a",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 43
        }
      },
      {
        "id": "gate-l-wall",
        "from": "gate-l",
        "to": "wall",
        "ticks": 86
      },
      {
        "id": "gate-r-wall",
        "from": "gate-r",
        "to": "wall",
        "ticks": 86
      },
      {
        "id": "index-b-south-l",
        "from": "south-l",
        "to": "index-b",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 43
        }
      },
      {
        "id": "index-b-south-r",
        "from": "south-r",
        "to": "index-b",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 43
        }
      },
      {
        "id": "gate-l-north-l",
        "from": "north-l",
        "to": "gate-l",
        "ticks": 82
      },
      {
        "id": "gate-r-north-r",
        "from": "north-r",
        "to": "gate-r",
        "ticks": 82
      },
      {
        "id": "gate-l-south-l",
        "from": "south-l",
        "to": "gate-l",
        "ticks": 84
      },
      {
        "id": "gate-r-south-r",
        "from": "south-r",
        "to": "gate-r",
        "ticks": 84
      },
      {
        "id": "index-b-wall",
        "from": "wall",
        "to": "index-b",
        "ticks": 91
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "index-a",
        "index-b"
      ],
      "scoreGoal": 115,
      "periodTicks": 20
    }
  },
  {
    "id": "archive-6-b",
    "title": "The Final Volume",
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
        "x": 85,
        "y": 950,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 915,
        "y": 950,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 135,
        "y": 50,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 865,
        "y": 50,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "route-l",
        "type": "relay",
        "x": 340,
        "y": 95,
        "owner": null,
        "units": 15
      },
      {
        "id": "route-r",
        "type": "relay",
        "x": 660,
        "y": 95,
        "owner": null,
        "units": 15
      },
      {
        "id": "gate-l",
        "type": "bastion",
        "x": 265,
        "y": 500,
        "owner": null,
        "units": 20
      },
      {
        "id": "gate-r",
        "type": "bastion",
        "x": 735,
        "y": 500,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "reserve-l",
        "type": "vault",
        "x": 350,
        "y": 875,
        "owner": null,
        "units": 18
      },
      {
        "id": "reserve-r",
        "type": "vault",
        "x": 650,
        "y": 875,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "volume-n",
        "type": "vault",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 40
      },
      {
        "id": "bastion",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 38
      },
      {
        "id": "volume-s",
        "type": "vault",
        "x": 500,
        "y": 900,
        "owner": null,
        "units": 40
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
        "id": "forge-l-route-l",
        "from": "forge-l",
        "to": "route-l",
        "ticks": 84
      },
      {
        "id": "forge-r-route-r",
        "from": "forge-r",
        "to": "route-r",
        "ticks": 84
      },
      {
        "id": "route-l-volume-n",
        "from": "route-l",
        "to": "volume-n",
        "ticks": 102,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "route-r-volume-n",
        "from": "route-r",
        "to": "volume-n",
        "ticks": 102,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "bastion-gate-l",
        "from": "gate-l",
        "to": "bastion",
        "ticks": 84
      },
      {
        "id": "bastion-gate-r",
        "from": "gate-r",
        "to": "bastion",
        "ticks": 84
      },
      {
        "id": "reserve-l-root-l",
        "from": "root-l",
        "to": "reserve-l",
        "ticks": 82
      },
      {
        "id": "reserve-r-root-r",
        "from": "root-r",
        "to": "reserve-r",
        "ticks": 82
      },
      {
        "id": "reserve-l-volume-s",
        "from": "reserve-l",
        "to": "volume-s",
        "ticks": 102,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 45
        }
      },
      {
        "id": "reserve-r-volume-s",
        "from": "reserve-r",
        "to": "volume-s",
        "ticks": 102,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 45
        }
      },
      {
        "id": "gate-l-route-l",
        "from": "gate-l",
        "to": "route-l",
        "ticks": 85
      },
      {
        "id": "gate-r-route-r",
        "from": "gate-r",
        "to": "route-r",
        "ticks": 85
      },
      {
        "id": "gate-l-reserve-l",
        "from": "gate-l",
        "to": "reserve-l",
        "ticks": 85
      },
      {
        "id": "gate-r-reserve-r",
        "from": "gate-r",
        "to": "reserve-r",
        "ticks": 85
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "volume-n",
        "volume-s"
      ],
      "siteGoals": {
        "volume-n": 48,
        "volume-s": 48
      },
      "scoreGoal": 96,
      "minGarrison": 12
    }
  },
  {
    "id": "archive-6-c",
    "title": "The Last Three Seals",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "home-l",
        "type": "core",
        "x": 15,
        "y": 80,
        "owner": "teal",
        "units": 27
      },
      {
        "id": "home-r",
        "type": "core",
        "x": 985,
        "y": 80,
        "owner": "copper",
        "units": 27
      },
      {
        "id": "root-l",
        "type": "core",
        "x": 110,
        "y": 925,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "root-r",
        "type": "core",
        "x": 890,
        "y": 925,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "forge-l",
        "type": "forge",
        "x": 95,
        "y": 490,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "forge-r",
        "type": "forge",
        "x": 905,
        "y": 490,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "north-l",
        "type": "bastion",
        "x": 350,
        "y": 80,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "north-r",
        "type": "bastion",
        "x": 650,
        "y": 80,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "middle-l",
        "type": "relay",
        "x": 295,
        "y": 490,
        "owner": null,
        "units": 17
      },
      {
        "id": "middle-r",
        "type": "relay",
        "x": 705,
        "y": 490,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "south-l",
        "type": "vault",
        "x": 350,
        "y": 855,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "south-r",
        "type": "vault",
        "x": 650,
        "y": 855,
        "owner": "copper",
        "units": 13
      },
      {
        "id": "seal-a",
        "type": "relay",
        "x": 500,
        "y": 100,
        "owner": null,
        "units": 33
      },
      {
        "id": "seal-b",
        "type": "bastion",
        "x": 500,
        "y": 485,
        "owner": null,
        "units": 28
      },
      {
        "id": "seal-c",
        "type": "relay",
        "x": 500,
        "y": 900,
        "owner": null,
        "units": 33
      }
    ],
    "edges": [
      {
        "id": "forge-l-home-l",
        "from": "home-l",
        "to": "forge-l",
        "ticks": 84
      },
      {
        "id": "forge-r-home-r",
        "from": "home-r",
        "to": "forge-r",
        "ticks": 84
      },
      {
        "id": "forge-l-root-l",
        "from": "root-l",
        "to": "forge-l",
        "ticks": 84
      },
      {
        "id": "forge-r-root-r",
        "from": "root-r",
        "to": "forge-r",
        "ticks": 84
      },
      {
        "id": "home-l-north-l",
        "from": "home-l",
        "to": "north-l",
        "ticks": 86
      },
      {
        "id": "home-r-north-r",
        "from": "home-r",
        "to": "north-r",
        "ticks": 86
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
        "ticks": 83
      },
      {
        "id": "forge-r-middle-r",
        "from": "forge-r",
        "to": "middle-r",
        "ticks": 83
      },
      {
        "id": "north-l-seal-a",
        "from": "north-l",
        "to": "seal-a",
        "ticks": 85
      },
      {
        "id": "north-r-seal-a",
        "from": "north-r",
        "to": "seal-a",
        "ticks": 85
      },
      {
        "id": "middle-l-seal-b",
        "from": "middle-l",
        "to": "seal-b",
        "ticks": 83
      },
      {
        "id": "middle-r-seal-b",
        "from": "middle-r",
        "to": "seal-b",
        "ticks": 83
      },
      {
        "id": "seal-c-south-l",
        "from": "south-l",
        "to": "seal-c",
        "ticks": 88
      },
      {
        "id": "seal-c-south-r",
        "from": "south-r",
        "to": "seal-c",
        "ticks": 88
      },
      {
        "id": "middle-l-north-l",
        "from": "middle-l",
        "to": "north-l",
        "ticks": 85
      },
      {
        "id": "middle-r-north-r",
        "from": "middle-r",
        "to": "north-r",
        "ticks": 85
      },
      {
        "id": "middle-l-south-l",
        "from": "middle-l",
        "to": "south-l",
        "ticks": 86
      },
      {
        "id": "middle-r-south-r",
        "from": "middle-r",
        "to": "south-r",
        "ticks": 86
      },
      {
        "id": "seal-a-seal-b",
        "from": "seal-a",
        "to": "seal-b",
        "ticks": 93
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "seal-a",
        "seal-b",
        "seal-c"
      ],
      "ticks": 500
    }
  }
];
export const layouts={
  "archive-proto-circuit": {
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
      "index": [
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
      "index": [
        550,
        490
      ]
    }
  },
  "archive-proto-quota": {
    "portrait": {
      "home-l": [
        500,
        30
      ],
      "home-r": [
        500,
        970
      ],
      "root-l": [
        930,
        140
      ],
      "root-r": [
        930,
        860
      ],
      "forge-l": [
        55,
        130
      ],
      "forge-r": [
        55,
        870
      ],
      "shelf-l": [
        80,
        325
      ],
      "shelf-r": [
        80,
        675
      ],
      "guard-l": [
        480,
        275
      ],
      "guard-r": [
        480,
        725
      ],
      "store-l": [
        835,
        350
      ],
      "store-r": [
        835,
        650
      ],
      "folio": [
        80,
        500
      ],
      "wall": [
        480,
        500
      ],
      "codex": [
        900,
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
      "root-l": [
        140,
        930
      ],
      "root-r": [
        860,
        930
      ],
      "forge-l": [
        130,
        55
      ],
      "forge-r": [
        870,
        55
      ],
      "shelf-l": [
        325,
        80
      ],
      "shelf-r": [
        675,
        80
      ],
      "guard-l": [
        275,
        480
      ],
      "guard-r": [
        725,
        480
      ],
      "store-l": [
        350,
        835
      ],
      "store-r": [
        650,
        835
      ],
      "folio": [
        500,
        80
      ],
      "wall": [
        500,
        480
      ],
      "codex": [
        500,
        900
      ]
    }
  },
  "archive-proto-hold": {
    "portrait": {
      "home-l": [
        450,
        45
      ],
      "home-r": [
        450,
        955
      ],
      "spare-l": [
        935,
        100
      ],
      "spare-r": [
        935,
        900
      ],
      "forge-l": [
        65,
        170
      ],
      "forge-r": [
        65,
        830
      ],
      "cut-l": [
        450,
        220
      ],
      "cut-r": [
        450,
        780
      ],
      "north-l": [
        105,
        350
      ],
      "north-r": [
        105,
        650
      ],
      "south-l": [
        840,
        350
      ],
      "south-r": [
        840,
        650
      ],
      "page-a": [
        80,
        500
      ],
      "page-b": [
        465,
        500
      ],
      "page-c": [
        920,
        500
      ]
    },
    "landscape": {
      "home-l": [
        45,
        450
      ],
      "home-r": [
        955,
        450
      ],
      "spare-l": [
        100,
        935
      ],
      "spare-r": [
        900,
        935
      ],
      "forge-l": [
        170,
        65
      ],
      "forge-r": [
        830,
        65
      ],
      "cut-l": [
        220,
        450
      ],
      "cut-r": [
        780,
        450
      ],
      "north-l": [
        350,
        105
      ],
      "north-r": [
        650,
        105
      ],
      "south-l": [
        350,
        840
      ],
      "south-r": [
        650,
        840
      ],
      "page-a": [
        500,
        80
      ],
      "page-b": [
        500,
        465
      ],
      "page-c": [
        500,
        920
      ]
    }
  },
  "archive-2-a": {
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
        940,
        50
      ],
      "root-r": [
        940,
        950
      ],
      "forge-l": [
        55,
        140
      ],
      "forge-r": [
        55,
        860
      ],
      "north-l": [
        95,
        325
      ],
      "north-r": [
        95,
        675
      ],
      "gate-l": [
        500,
        275
      ],
      "gate-r": [
        500,
        725
      ],
      "south-l": [
        875,
        350
      ],
      "south-r": [
        875,
        650
      ],
      "margin": [
        110,
        500
      ],
      "wall": [
        500,
        500
      ],
      "well": [
        895,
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
        50,
        940
      ],
      "root-r": [
        950,
        940
      ],
      "forge-l": [
        140,
        55
      ],
      "forge-r": [
        860,
        55
      ],
      "north-l": [
        325,
        95
      ],
      "north-r": [
        675,
        95
      ],
      "gate-l": [
        275,
        500
      ],
      "gate-r": [
        725,
        500
      ],
      "south-l": [
        350,
        875
      ],
      "south-r": [
        650,
        875
      ],
      "margin": [
        500,
        110
      ],
      "wall": [
        500,
        500
      ],
      "well": [
        500,
        895
      ]
    }
  },
  "archive-2-b": {
    "portrait": {
      "home-l": [
        55,
        15
      ],
      "home-r": [
        55,
        985
      ],
      "root-l": [
        950,
        150
      ],
      "root-r": [
        950,
        850
      ],
      "forge-l": [
        515,
        80
      ],
      "forge-r": [
        515,
        920
      ],
      "north-l": [
        100,
        330
      ],
      "north-r": [
        100,
        670
      ],
      "bridge-l": [
        510,
        305
      ],
      "bridge-r": [
        510,
        695
      ],
      "lower-l": [
        830,
        340
      ],
      "lower-r": [
        830,
        660
      ],
      "page-a": [
        100,
        500
      ],
      "page-b": [
        500,
        500
      ],
      "page-c": [
        900,
        500
      ]
    },
    "landscape": {
      "home-l": [
        15,
        55
      ],
      "home-r": [
        985,
        55
      ],
      "root-l": [
        150,
        950
      ],
      "root-r": [
        850,
        950
      ],
      "forge-l": [
        80,
        515
      ],
      "forge-r": [
        920,
        515
      ],
      "north-l": [
        330,
        100
      ],
      "north-r": [
        670,
        100
      ],
      "bridge-l": [
        305,
        510
      ],
      "bridge-r": [
        695,
        510
      ],
      "lower-l": [
        340,
        830
      ],
      "lower-r": [
        660,
        830
      ],
      "page-a": [
        500,
        100
      ],
      "page-b": [
        500,
        500
      ],
      "page-c": [
        500,
        900
      ]
    }
  },
  "archive-3-a": {
    "portrait": {
      "home-l": [
        500,
        0
      ],
      "home-r": [
        500,
        1000
      ],
      "north-l": [
        0,
        0
      ],
      "north-r": [
        0,
        1000
      ],
      "south-l": [
        1000,
        0
      ],
      "south-r": [
        1000,
        1000
      ],
      "ncut-l": [
        100,
        250
      ],
      "ncut-r": [
        100,
        750
      ],
      "pivot-l": [
        500,
        240
      ],
      "pivot-r": [
        500,
        760
      ],
      "scut-l": [
        900,
        250
      ],
      "scut-r": [
        900,
        750
      ],
      "nindex": [
        80,
        500
      ],
      "hub": [
        500,
        500
      ],
      "sindex": [
        920,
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
      "north-l": [
        0,
        0
      ],
      "north-r": [
        1000,
        0
      ],
      "south-l": [
        0,
        1000
      ],
      "south-r": [
        1000,
        1000
      ],
      "ncut-l": [
        250,
        100
      ],
      "ncut-r": [
        750,
        100
      ],
      "pivot-l": [
        240,
        500
      ],
      "pivot-r": [
        760,
        500
      ],
      "scut-l": [
        250,
        900
      ],
      "scut-r": [
        750,
        900
      ],
      "nindex": [
        500,
        80
      ],
      "hub": [
        500,
        500
      ],
      "sindex": [
        500,
        920
      ]
    }
  },
  "archive-3-b": {
    "portrait": {
      "home-l": [
        500,
        35
      ],
      "home-r": [
        500,
        965
      ],
      "vault-l": [
        900,
        60
      ],
      "vault-r": [
        900,
        940
      ],
      "roof-l": [
        60,
        140
      ],
      "roof-r": [
        60,
        860
      ],
      "ridge-l": [
        100,
        335
      ],
      "ridge-r": [
        100,
        665
      ],
      "bridge-l": [
        500,
        245
      ],
      "bridge-r": [
        500,
        755
      ],
      "foot-l": [
        850,
        350
      ],
      "foot-r": [
        850,
        650
      ],
      "obelisk": [
        100,
        500
      ],
      "ink": [
        500,
        500
      ],
      "stone": [
        885,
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
      "vault-l": [
        60,
        900
      ],
      "vault-r": [
        940,
        900
      ],
      "roof-l": [
        140,
        60
      ],
      "roof-r": [
        860,
        60
      ],
      "ridge-l": [
        335,
        100
      ],
      "ridge-r": [
        665,
        100
      ],
      "bridge-l": [
        245,
        500
      ],
      "bridge-r": [
        755,
        500
      ],
      "foot-l": [
        350,
        850
      ],
      "foot-r": [
        650,
        850
      ],
      "obelisk": [
        500,
        100
      ],
      "ink": [
        500,
        500
      ],
      "stone": [
        500,
        885
      ]
    }
  },
  "archive-4-a": {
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
        30,
        120
      ],
      "north-r": [
        30,
        880
      ],
      "seal-l": [
        85,
        350
      ],
      "seal-r": [
        85,
        650
      ],
      "cut-l": [
        495,
        245
      ],
      "cut-r": [
        495,
        755
      ],
      "south-l": [
        945,
        120
      ],
      "south-r": [
        945,
        880
      ],
      "arch-l": [
        895,
        350
      ],
      "arch-r": [
        895,
        650
      ],
      "rewrite": [
        90,
        500
      ],
      "copy": [
        500,
        500
      ],
      "lower": [
        900,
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
        120,
        30
      ],
      "north-r": [
        880,
        30
      ],
      "seal-l": [
        350,
        85
      ],
      "seal-r": [
        650,
        85
      ],
      "cut-l": [
        245,
        495
      ],
      "cut-r": [
        755,
        495
      ],
      "south-l": [
        120,
        945
      ],
      "south-r": [
        880,
        945
      ],
      "arch-l": [
        350,
        895
      ],
      "arch-r": [
        650,
        895
      ],
      "rewrite": [
        500,
        90
      ],
      "copy": [
        500,
        500
      ],
      "lower": [
        500,
        900
      ]
    }
  },
  "archive-4-b": {
    "portrait": {
      "home-l": [
        80,
        20
      ],
      "root-l": [
        920,
        80
      ],
      "forge-l": [
        100,
        220
      ],
      "pivot-l": [
        500,
        180
      ],
      "store-l": [
        860,
        310
      ],
      "folio-a": [
        120,
        500
      ],
      "wall": [
        500,
        500
      ],
      "folio-b": [
        910,
        500
      ],
      "home-r": [
        480,
        965
      ],
      "root-r": [
        25,
        925
      ],
      "gate-r": [
        100,
        735
      ],
      "relay-r": [
        515,
        760
      ],
      "reserve-r": [
        900,
        760
      ]
    },
    "landscape": {
      "home-l": [
        20,
        80
      ],
      "root-l": [
        80,
        920
      ],
      "forge-l": [
        220,
        100
      ],
      "pivot-l": [
        180,
        500
      ],
      "store-l": [
        310,
        860
      ],
      "folio-a": [
        500,
        120
      ],
      "wall": [
        500,
        500
      ],
      "folio-b": [
        500,
        910
      ],
      "home-r": [
        965,
        480
      ],
      "root-r": [
        925,
        25
      ],
      "gate-r": [
        735,
        100
      ],
      "relay-r": [
        760,
        515
      ],
      "reserve-r": [
        760,
        900
      ]
    }
  },
  "archive-5-a": {
    "portrait": {
      "home-l": [
        520,
        35
      ],
      "home-r": [
        520,
        965
      ],
      "root-l": [
        940,
        75
      ],
      "root-r": [
        940,
        925
      ],
      "forge-l": [
        55,
        160
      ],
      "forge-r": [
        55,
        840
      ],
      "north-l": [
        85,
        345
      ],
      "north-r": [
        85,
        655
      ],
      "gate-l": [
        520,
        270
      ],
      "gate-r": [
        520,
        730
      ],
      "reserve-l": [
        860,
        345
      ],
      "reserve-r": [
        860,
        655
      ],
      "lumen": [
        95,
        500
      ],
      "memory": [
        500,
        500
      ],
      "shade": [
        895,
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
      "root-l": [
        75,
        940
      ],
      "root-r": [
        925,
        940
      ],
      "forge-l": [
        160,
        55
      ],
      "forge-r": [
        840,
        55
      ],
      "north-l": [
        345,
        85
      ],
      "north-r": [
        655,
        85
      ],
      "gate-l": [
        270,
        520
      ],
      "gate-r": [
        730,
        520
      ],
      "reserve-l": [
        345,
        860
      ],
      "reserve-r": [
        655,
        860
      ],
      "lumen": [
        500,
        95
      ],
      "memory": [
        500,
        500
      ],
      "shade": [
        500,
        895
      ]
    }
  },
  "archive-5-b": {
    "portrait": {
      "home-l": [
        500,
        35
      ],
      "home-r": [
        500,
        965
      ],
      "root-l": [
        920,
        150
      ],
      "root-r": [
        920,
        850
      ],
      "forge-l": [
        55,
        150
      ],
      "forge-r": [
        55,
        850
      ],
      "north-l": [
        85,
        350
      ],
      "north-r": [
        85,
        650
      ],
      "wall-l": [
        500,
        280
      ],
      "wall-r": [
        500,
        720
      ],
      "reserve-l": [
        855,
        350
      ],
      "reserve-r": [
        855,
        650
      ],
      "shelf-a": [
        90,
        500
      ],
      "shelf-b": [
        500,
        500
      ],
      "shelf-c": [
        890,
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
      "root-l": [
        150,
        920
      ],
      "root-r": [
        850,
        920
      ],
      "forge-l": [
        150,
        55
      ],
      "forge-r": [
        850,
        55
      ],
      "north-l": [
        350,
        85
      ],
      "north-r": [
        650,
        85
      ],
      "wall-l": [
        280,
        500
      ],
      "wall-r": [
        720,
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
      "shelf-a": [
        500,
        90
      ],
      "shelf-b": [
        500,
        500
      ],
      "shelf-c": [
        500,
        890
      ]
    }
  },
  "archive-5-c": {
    "portrait": {
      "home-l": [
        75,
        0
      ],
      "home-r": [
        75,
        1000
      ],
      "root-l": [
        935,
        105
      ],
      "root-r": [
        935,
        895
      ],
      "forge-l": [
        495,
        115
      ],
      "forge-r": [
        495,
        885
      ],
      "north-l": [
        80,
        335
      ],
      "north-r": [
        80,
        665
      ],
      "bridge-l": [
        475,
        265
      ],
      "bridge-r": [
        475,
        735
      ],
      "south-l": [
        835,
        355
      ],
      "south-r": [
        835,
        645
      ],
      "seal": [
        100,
        500
      ],
      "echo": [
        480,
        500
      ],
      "vault": [
        895,
        500
      ]
    },
    "landscape": {
      "home-l": [
        0,
        75
      ],
      "home-r": [
        1000,
        75
      ],
      "root-l": [
        105,
        935
      ],
      "root-r": [
        895,
        935
      ],
      "forge-l": [
        115,
        495
      ],
      "forge-r": [
        885,
        495
      ],
      "north-l": [
        335,
        80
      ],
      "north-r": [
        665,
        80
      ],
      "bridge-l": [
        265,
        475
      ],
      "bridge-r": [
        735,
        475
      ],
      "south-l": [
        355,
        835
      ],
      "south-r": [
        645,
        835
      ],
      "seal": [
        500,
        100
      ],
      "echo": [
        500,
        480
      ],
      "vault": [
        500,
        895
      ]
    }
  },
  "archive-6-a": {
    "portrait": {
      "home-l": [
        500,
        30
      ],
      "home-r": [
        500,
        970
      ],
      "root-l": [
        930,
        130
      ],
      "root-r": [
        930,
        870
      ],
      "forge-l": [
        55,
        145
      ],
      "forge-r": [
        55,
        855
      ],
      "north-l": [
        90,
        345
      ],
      "north-r": [
        90,
        655
      ],
      "gate-l": [
        480,
        255
      ],
      "gate-r": [
        480,
        745
      ],
      "south-l": [
        860,
        345
      ],
      "south-r": [
        860,
        655
      ],
      "index-a": [
        100,
        500
      ],
      "wall": [
        500,
        500
      ],
      "index-b": [
        890,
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
      "root-l": [
        130,
        930
      ],
      "root-r": [
        870,
        930
      ],
      "forge-l": [
        145,
        55
      ],
      "forge-r": [
        855,
        55
      ],
      "north-l": [
        345,
        90
      ],
      "north-r": [
        655,
        90
      ],
      "gate-l": [
        255,
        480
      ],
      "gate-r": [
        745,
        480
      ],
      "south-l": [
        345,
        860
      ],
      "south-r": [
        655,
        860
      ],
      "index-a": [
        500,
        100
      ],
      "wall": [
        500,
        500
      ],
      "index-b": [
        500,
        890
      ]
    }
  },
  "archive-6-b": {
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
        950,
        85
      ],
      "root-r": [
        950,
        915
      ],
      "forge-l": [
        50,
        135
      ],
      "forge-r": [
        50,
        865
      ],
      "route-l": [
        95,
        340
      ],
      "route-r": [
        95,
        660
      ],
      "gate-l": [
        500,
        265
      ],
      "gate-r": [
        500,
        735
      ],
      "reserve-l": [
        875,
        350
      ],
      "reserve-r": [
        875,
        650
      ],
      "volume-n": [
        100,
        500
      ],
      "bastion": [
        500,
        500
      ],
      "volume-s": [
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
        85,
        950
      ],
      "root-r": [
        915,
        950
      ],
      "forge-l": [
        135,
        50
      ],
      "forge-r": [
        865,
        50
      ],
      "route-l": [
        340,
        95
      ],
      "route-r": [
        660,
        95
      ],
      "gate-l": [
        265,
        500
      ],
      "gate-r": [
        735,
        500
      ],
      "reserve-l": [
        350,
        875
      ],
      "reserve-r": [
        650,
        875
      ],
      "volume-n": [
        500,
        100
      ],
      "bastion": [
        500,
        500
      ],
      "volume-s": [
        500,
        900
      ]
    }
  },
  "archive-6-c": {
    "portrait": {
      "home-l": [
        80,
        15
      ],
      "home-r": [
        80,
        985
      ],
      "root-l": [
        925,
        110
      ],
      "root-r": [
        925,
        890
      ],
      "forge-l": [
        490,
        95
      ],
      "forge-r": [
        490,
        905
      ],
      "north-l": [
        80,
        350
      ],
      "north-r": [
        80,
        650
      ],
      "middle-l": [
        490,
        295
      ],
      "middle-r": [
        490,
        705
      ],
      "south-l": [
        855,
        350
      ],
      "south-r": [
        855,
        650
      ],
      "seal-a": [
        100,
        500
      ],
      "seal-b": [
        485,
        500
      ],
      "seal-c": [
        900,
        500
      ]
    },
    "landscape": {
      "home-l": [
        15,
        80
      ],
      "home-r": [
        985,
        80
      ],
      "root-l": [
        110,
        925
      ],
      "root-r": [
        890,
        925
      ],
      "forge-l": [
        95,
        490
      ],
      "forge-r": [
        905,
        490
      ],
      "north-l": [
        350,
        80
      ],
      "north-r": [
        650,
        80
      ],
      "middle-l": [
        295,
        490
      ],
      "middle-r": [
        705,
        490
      ],
      "south-l": [
        350,
        855
      ],
      "south-r": [
        650,
        855
      ],
      "seal-a": [
        500,
        100
      ],
      "seal-b": [
        500,
        485
      ],
      "seal-c": [
        500,
        900
      ]
    }
  }
};
export const metadata={
  "archive-proto-circuit": {
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "fortification"
    },
    "note": "Every faction starts scoring one supplied Seal. The neutral central Index Relay has only two defenders, but each rival can send from its own Seal. Commit early to the exposed shared point or cut rival Gate supply while retaining your initial Seal.",
    "objective": "circuit"
  },
  "archive-proto-quota": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Both factions have two supply roots, limiting easy conquest shortcut. Rival controls the central Guard. Secure both exterior Vaults via opposite timed routes and commit 44 forces at each while leaving12.",
    "objective": "commit"
  },
  "archive-proto-hold": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Three disconnected neutral Pages require simultaneous defense. Rival owns northern gate and central cut; reclaim through separated routes, central Page alone cannot secure the mission.",
    "objective": "hold"
  },
  "archive-2-a": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Two equal Vault quotas through alternating timed routes. Both factions have dual independent Cores; the rival starts guarding the middle, which cannot shortcut either deposit.",
    "objective": "commit"
  },
  "archive-2-b": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Rival controls northern Bastion and central Relay. Two independent friendly Cores support separate page approaches; hold both outer Pages simultaneously.",
    "objective": "hold"
  },
  "archive-3-a": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Each faction has two supplied score Relays linked through an occupied supply choke. Cut a chokepoint to interrupt a rival marker, or take two neutral Indexes. Alternate routes through the Forge can restore supply.",
    "objective": "circuit"
  },
  "archive-3-b": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Rival controls ridge, lower Relay, bridge and central Vault. Retake central Ink and upper Obelisk, using lower alternate route as diversion.",
    "objective": "hold"
  },
  "archive-4-a": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Both start one isolated Seal, rival owns the connecting Cut Bastion. Restore your own supply or take two central marked Relays.",
    "objective": "circuit"
  },
  "archive-4-b": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Asymmetric archive routes: your upper Forge has a direct but phase-dependent path to the first Folio; your low Core must stage via a Vault. The rival has a protected, already-owned lower Reserve and an upper Gate; its faster central Relay route can contest both. Each side has two Cores, visible unequal routes, and equal paid 45+45 quotas. The opposing upper Gate and center Relay are already occupied, visibly threatening the timed advance.",
    "objective": "commit"
  },
  "archive-5-a": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Rival begins central Gate and reserve. Single contested Memory Vault pays score; preserve enough force to hold the route, or cut enemy reinforcements.",
    "objective": "commit"
  },
  "archive-5-b": {
    "rivalDoctrines": {
      "copper": "expansion"
    },
    "note": "Rival starts Wall Bastion, but central Shelf Relay has no direct route from either home. Score by linking outer shelves and supporting center from both routes.",
    "objective": "circuit"
  },
  "archive-5-c": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Rival begins three heavily positioned frontier sites. Reuse either friendly Core to contest the upper Seal and lower Vault simultaneously.",
    "objective": "hold"
  },
  "archive-6-a": {
    "rivalDoctrines": {
      "copper": "expansion"
    },
    "note": "Two outer marks, rival has northern Relay; alternate timed routes and central Wall deny direct shortcuts between markers.",
    "objective": "circuit"
  },
  "archive-6-b": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Each side has two Cores and two independent timed commitment approaches. Rival controls central Gate and lower reserve, so both paid Vaults need secure routes.",
    "objective": "commit"
  },
  "archive-6-c": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Both rival defensive approaches are occupied. You hold the upper Bastion and lower supply Vault, but not the central approach. Three independent Seal objectives require coordinated reinforcement and a contested central breach.",
    "objective": "hold"
  }
};
export const itineraries=[
  {
    "id": "empyrean-archive-proto",
    "name": "The Living Index",
    "fronts": [
      "archive-proto-circuit",
      "archive-proto-quota",
      "archive-proto-hold"
    ],
    "sector": "empyrean-archive",
    "rankedSeed": 1
  },
  {
    "id": "archive-exile",
    "name": "Pages in Exile",
    "fronts": [
      "archive-2-a",
      "archive-2-b"
    ],
    "sector": "empyrean-archive",
    "rankedSeed": 1
  },
  {
    "id": "archive-catalogue",
    "name": "The Catalogue War",
    "fronts": [
      "archive-3-a",
      "archive-3-b"
    ],
    "sector": "empyrean-archive",
    "rankedSeed": 1
  },
  {
    "id": "archive-palimpsest",
    "name": "The Palimpsest",
    "fronts": [
      "archive-4-a",
      "archive-4-b"
    ],
    "sector": "empyrean-archive",
    "rankedSeed": 1
  },
  {
    "id": "archive-memory",
    "name": "Hall of Memory",
    "fronts": [
      "archive-5-a",
      "archive-5-b",
      "archive-5-c"
    ],
    "sector": "empyrean-archive",
    "rankedSeed": 31
  },
  {
    "id": "archive-last-volume",
    "name": "The Last Volume",
    "fronts": [
      "archive-6-a",
      "archive-6-b",
      "archive-6-c"
    ],
    "sector": "empyrean-archive",
    "rankedSeed": 1
  }
];
export const labels={
  "archive-proto-circuit": {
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
    "index": "Index"
  },
  "archive-proto-quota": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "shelf-l": "Aster Shelf",
    "shelf-r": "Vesper Shelf",
    "guard-l": "Aster Guard",
    "guard-r": "Vesper Guard",
    "store-l": "Aster Store",
    "store-r": "Vesper Store",
    "folio": "Folio",
    "wall": "Wall",
    "codex": "Codex"
  },
  "archive-proto-hold": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "spare-l": "Aster Spare",
    "spare-r": "Vesper Spare",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "cut-l": "Aster Cut",
    "cut-r": "Vesper Cut",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "page-a": "Page A",
    "page-b": "Page B",
    "page-c": "Page C"
  },
  "archive-2-a": {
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
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "margin": "Margin",
    "wall": "Wall",
    "well": "Well"
  },
  "archive-2-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "bridge-l": "Aster Bridge",
    "bridge-r": "Vesper Bridge",
    "lower-l": "Aster Lower",
    "lower-r": "Vesper Lower",
    "page-a": "Page A",
    "page-b": "Page B",
    "page-c": "Page C"
  },
  "archive-3-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "ncut-l": "Aster Ncut",
    "ncut-r": "Vesper Ncut",
    "pivot-l": "Aster Pivot",
    "pivot-r": "Vesper Pivot",
    "scut-l": "Aster Scut",
    "scut-r": "Vesper Scut",
    "nindex": "Nindex",
    "hub": "Hub",
    "sindex": "Sindex"
  },
  "archive-3-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "vault-l": "Aster Vault",
    "vault-r": "Vesper Vault",
    "roof-l": "Aster Roof",
    "roof-r": "Vesper Roof",
    "ridge-l": "Aster Ridge",
    "ridge-r": "Vesper Ridge",
    "bridge-l": "Aster Bridge",
    "bridge-r": "Vesper Bridge",
    "foot-l": "Aster Foot",
    "foot-r": "Vesper Foot",
    "obelisk": "Obelisk",
    "ink": "Ink",
    "stone": "Stone"
  },
  "archive-4-a": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "seal-l": "Aster Seal",
    "seal-r": "Vesper Seal",
    "cut-l": "Aster Cut",
    "cut-r": "Vesper Cut",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "arch-l": "Aster Arch",
    "arch-r": "Vesper Arch",
    "rewrite": "Rewrite",
    "copy": "Copy",
    "lower": "Lower"
  },
  "archive-4-b": {
    "home-l": "Aster Home",
    "root-l": "Aster Root",
    "forge-l": "Aster Forge",
    "pivot-l": "Aster Pivot",
    "store-l": "Aster Store",
    "folio-a": "Folio A",
    "wall": "Wall",
    "folio-b": "Folio B",
    "home-r": "Vesper Home",
    "root-r": "Vesper Root",
    "gate-r": "Vesper Gate",
    "relay-r": "Vesper Relay",
    "reserve-r": "Vesper Reserve"
  },
  "archive-5-a": {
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
    "lumen": "Lumen",
    "memory": "Memory",
    "shade": "Shade"
  },
  "archive-5-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "wall-l": "Aster Wall",
    "wall-r": "Vesper Wall",
    "reserve-l": "Aster Reserve",
    "reserve-r": "Vesper Reserve",
    "shelf-a": "Shelf A",
    "shelf-b": "Shelf B",
    "shelf-c": "Shelf C"
  },
  "archive-5-c": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "north-l": "Aster North",
    "north-r": "Vesper North",
    "bridge-l": "Aster Bridge",
    "bridge-r": "Vesper Bridge",
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "seal": "Seal",
    "echo": "Echo",
    "vault": "Vault"
  },
  "archive-6-a": {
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
    "south-l": "Aster South",
    "south-r": "Vesper South",
    "index-a": "Index A",
    "wall": "Wall",
    "index-b": "Index B"
  },
  "archive-6-b": {
    "home-l": "Aster Home",
    "home-r": "Vesper Home",
    "root-l": "Aster Root",
    "root-r": "Vesper Root",
    "forge-l": "Aster Forge",
    "forge-r": "Vesper Forge",
    "route-l": "Aster Route",
    "route-r": "Vesper Route",
    "gate-l": "Aster Gate",
    "gate-r": "Vesper Gate",
    "reserve-l": "Aster Reserve",
    "reserve-r": "Vesper Reserve",
    "volume-n": "Volume N",
    "bastion": "Bastion",
    "volume-s": "Volume S"
  },
  "archive-6-c": {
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
    "seal-a": "Seal A",
    "seal-b": "Seal B",
    "seal-c": "Seal C"
  }
};
