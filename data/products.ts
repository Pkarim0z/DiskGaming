export const products = [
  {
    "slug": "drive-500gb-hdd",
    "type": "drive",
    "name": "External HDD 500GB",
    "category": "Hard Drives",
    "capacity": "500GB",
    "driveType": "HDD",
    "condition": "Used",
    "price": 25,
    "available": true,
    "stock": 3,
    "includedGames": [
      "Minecraft",
      "Left 4 Dead 2"
    ],
    "compatibility": "PC, laptop (USB connection)",
    "specifications": {
      "Interface": "USB 3.0",
      "Capacity": "500GB",
      "Drive type": "HDD"
    },
    "description": "Portable external storage with room for games and files.",
    "image": "https://images.unsplash.com/photo-1597872200969-2b65d56bdc07?auto=format&fit=crop&w=900&q=80"
  },
  {
    "slug": "drive-1tb-ssd",
    "type": "drive",
    "name": "External SSD 1TB",
    "category": "Hard Drives",
    "capacity": "1TB",
    "driveType": "SSD",
    "condition": "New",
    "price": 65,
    "available": true,
    "stock": 2,
    "includedGames": [
      "Cyberpunk 2077",
      "Forza Horizon 5"
    ],
    "compatibility": "PC, laptop (USB connection)",
    "specifications": {
      "Interface": "USB 3.2",
      "Capacity": "1TB",
      "Drive type": "SSD"
    },
    "description": "Portable solid-state storage for faster transfer workflows.",
    "image": "https://images.unsplash.com/photo-1610438235357-5c9b1a4c8a6a?auto=format&fit=crop&w=900&q=80"
  },
  {
    "slug": "drive-320gb-hdd",
    "type": "drive",
    "name": "External HDD 320GB",
    "category": "Hard Drives",
    "capacity": "320GB",
    "driveType": "HDD",
    "condition": "Used",
    "price": 18,
    "available": false,
    "stock": 0,
    "includedGames": [
      "Left 4 Dead 2"
    ],
    "compatibility": "PC, laptop (USB connection)",
    "specifications": {
      "Interface": "USB 3.0",
      "Capacity": "320GB",
      "Drive type": "HDD"
    },
    "description": "Compact storage drive. Availability can be requested.",
    "image": "https://images.unsplash.com/photo-1597872200969-2b65d56bdc07?auto=format&fit=crop&w=900&q=80"
  },
  {
    "slug": "controller-pc",
    "type": "accessory",
    "name": "PC Gaming Controller",
    "category": "Controllers",
    "condition": "New",
    "price": 22,
    "available": true,
    "stock": 4,
    "compatibility": "Windows PC",
    "specifications": {
      "Connection": "USB",
      "Compatibility": "Windows PC",
      "Type": "Game controller"
    },
    "description": "Controller for PC gaming sessions.",
    "image": "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=900&q=80"
  },
  {
    "slug": "controller-ps4",
    "type": "accessory",
    "name": "PS4 Compatible Controller",
    "category": "Controllers",
    "condition": "Used",
    "price": 20,
    "available": true,
    "stock": 2,
    "compatibility": "PS4; PC compatibility varies",
    "specifications": {
      "Connection": "USB / wireless (model dependent)",
      "Compatibility": "PS4, possible PC",
      "Type": "Controller"
    },
    "description": "Controller. Check model and compatibility before purchase.",
    "image": "https://images.unsplash.com/photo-1600080972464-8e5f35f63b08?auto=format&fit=crop&w=900&q=80"
  },
  {
    "slug": "gaming-headset",
    "type": "accessory",
    "name": "Gaming Headset",
    "category": "Headsets",
    "condition": "New",
    "price": 18,
    "available": true,
    "stock": 5,
    "compatibility": "PC; consoles depending on connection",
    "specifications": {
      "Connection": "3.5mm",
      "Audio": "Stereo",
      "Category": "Headset"
    },
    "description": "Headset for games, chat and everyday listening.",
    "image": "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=80"
  }
] as const;
export type Product = (typeof products)[number];
