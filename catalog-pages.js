const PAGE_GROUPS = {
  arrivals: [
    "olive-fleece",
    "grey-fleece",
    "grey-cord",
    "beige-cord",
    "tan-jacket",
    "coffee-jacket",
    "green-oxford",
    "pink-oxford",
    "ash-flannel",
    "denim-flannel",
    "beige-flannel",
    "white-oxford"
  ]
};

for (const [cat, ids] of Object.entries(PAGE_GROUPS)) {
  for (const item of PRODUCTS) {
    if (ids.includes(item.id)) item.groups = (item.groups || []).concat(cat);
  }
}
