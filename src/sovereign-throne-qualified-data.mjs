// Exact authored pilot data; no rules.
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
  }
};
export const metadata={
  "sovereign-proto-circuit": {
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "echo-root"
    },
    "note": "Each faction owns an isolated Seal and cannot score until it reconnects. Two alternative connections via Gate and Forge; the central Forum Bastion can cross-cut any rival supply."
  },
  "sovereign-proto-quota": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Both sides hold two deployed supply routes with distinct travel windows. The opposing Gate threatens the center; the two exterior Crown Vaults require equal paid quota50 and reserve14."
  },
  "sovereign-proto-hold": {
    "rivalDoctrines": {
      "copper": "expansion",
      "violet": "fortification"
    },
    "note": "Capture the central Throne and maintain connected control for 30 seconds. Each rival has a faster direct inner bridge route, while your starting Keep allows a flank through the boundary Seals. Cut opposing bridge supply or seize their Forge reserves to prevent mass reinforcement."
  }
};
export const itineraries=[
  {
    "id": "sovereign-convergence-proto",
    "name": "The Crown Parliament",
    "sector": "sovereign-convergence",
    "rankedSeed": 1,
    "fronts": [
      "sovereign-proto-circuit",
      "sovereign-proto-quota",
      "sovereign-proto-hold"
    ]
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
  }
};
