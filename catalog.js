export const CATEGORY_ORDER = ["蔬菜", "水果", "蛋奶", "肉类", "主食", "饮品", "零食", "调味", "其他"];

export const DEFAULT_SHELF_LIFE_BY_CATEGORY = {
  蔬菜: 4,
  水果: 6,
  蛋奶: 10,
  肉类: 2,
  主食: 3,
  饮品: 5,
  零食: 30,
  调味: 90,
  其他: 7,
};

export const CATALOG = [
  { name: "西兰花", category: "蔬菜", shelfLifeDays: 3, prompt: "cute sticker style broccoli on cream background, soft pastel, watercolor texture, high detail, realistic food, gentle shadow, centered composition" },
  { name: "生菜", category: "蔬菜", shelfLifeDays: 3, prompt: "cute sticker style lettuce leaves, soft pastel, watercolor texture, realistic, gentle shadow, cream background, centered" },
  { name: "空心菜", category: "蔬菜", shelfLifeDays: 2, prompt: "cute sticker style water spinach, morning glory vegetable, kangkong bunch with long green stems, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "番茄", category: "蔬菜", shelfLifeDays: 5, prompt: "cute sticker style ripe tomatoes with green stems, soft pastel, watercolor texture, realistic, cream background, centered, subtle shadow" },
  { name: "黄瓜", category: "蔬菜", shelfLifeDays: 5, prompt: "cute sticker style fresh cucumber, soft pastel, watercolor texture, realistic, cream background, centered, subtle shadow" },
  { name: "胡萝卜", category: "蔬菜", shelfLifeDays: 10, prompt: "cute sticker style carrot with leafy tops, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "土豆", category: "蔬菜", shelfLifeDays: 14, prompt: "cute sticker style potatoes, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "洋葱", category: "蔬菜", shelfLifeDays: 14, prompt: "cute sticker style onion, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "蘑菇", category: "蔬菜", shelfLifeDays: 3, prompt: "cute sticker style mushrooms, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },

  { name: "苹果", category: "水果", shelfLifeDays: 10, prompt: "cute sticker style red apple with shine, soft pastel, watercolor texture, realistic, cream background, centered, subtle shadow" },
  { name: "香蕉", category: "水果", shelfLifeDays: 4, prompt: "cute sticker style banana bunch, soft pastel, watercolor texture, realistic, cream background, centered, subtle shadow" },
  { name: "草莓", category: "水果", shelfLifeDays: 3, prompt: "cute sticker style strawberries, soft pastel, watercolor texture, realistic, cream background, centered, subtle shadow" },
  { name: "蓝莓", category: "水果", shelfLifeDays: 5, prompt: "cute sticker style blueberries in small bowl with a few leaves, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "葡萄", category: "水果", shelfLifeDays: 5, prompt: "cute sticker style grapes cluster, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "橙子", category: "水果", shelfLifeDays: 7, prompt: "cute sticker style orange fruit with leaf, soft pastel, watercolor texture, realistic, cream background, centered, subtle shadow" },

  { name: "鸡蛋", category: "蛋奶", shelfLifeDays: 14, prompt: "cute sticker style eggs in carton, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "牛奶", category: "蛋奶", shelfLifeDays: 5, prompt: "cute sticker style milk bottle and carton, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "酸奶", category: "蛋奶", shelfLifeDays: 7, prompt: "cute sticker style yogurt cup with spoon, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "奶酪", category: "蛋奶", shelfLifeDays: 14, prompt: "cute sticker style cheese wedge, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },

  { name: "鸡胸肉", category: "肉类", shelfLifeDays: 2, prompt: "cute sticker style raw chicken breast on small tray, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "牛肉", category: "肉类", shelfLifeDays: 2, prompt: "cute sticker style fresh beef slices on small tray, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "猪肉片", category: "肉类", shelfLifeDays: 2, prompt: "cute sticker style sliced pork on small tray, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "猪肉", category: "肉类", shelfLifeDays: 2, prompt: "cute sticker style raw pork cuts on small tray, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },

  { name: "面包", category: "主食", shelfLifeDays: 4, prompt: "cute sticker style sliced bread loaf, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "米饭", category: "主食", shelfLifeDays: 2, prompt: "cute sticker style bowl of rice, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "面条", category: "主食", shelfLifeDays: 3, prompt: "cute sticker style noodles in bowl with chopsticks, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },

  { name: "果汁", category: "饮品", shelfLifeDays: 5, prompt: "cute sticker style orange juice glass with straw, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "豆浆", category: "饮品", shelfLifeDays: 3, prompt: "cute sticker style soy milk bottle, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },

  { name: "巧克力", category: "零食", shelfLifeDays: 60, prompt: "cute sticker style chocolate bar pieces, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "饼干", category: "零食", shelfLifeDays: 45, prompt: "cute sticker style cookies on plate, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },

  { name: "葱", category: "调味", shelfLifeDays: 7, prompt: "cute sticker style scallion (green onion) bunch, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "姜", category: "调味", shelfLifeDays: 30, prompt: "cute sticker style ginger root, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "蒜", category: "调味", shelfLifeDays: 30, prompt: "cute sticker style garlic bulb with cloves, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "盐", category: "调味", shelfLifeDays: 365, prompt: "cute sticker style salt shaker, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "酱油", category: "调味", shelfLifeDays: 180, prompt: "cute sticker style soy sauce bottle, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
  { name: "橄榄油", category: "调味", shelfLifeDays: 180, prompt: "cute sticker style olive oil bottle, soft pastel, watercolor texture, realistic, cream background, centered, gentle shadow" },
];
