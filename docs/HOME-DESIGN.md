# 线性图谱首页设计

## 参考网站

- VibeFather 的模板库以清晰的首屏焦点、少量强调色与卡片分组组织较多入口。首页以深绿主视觉和米白课程区形成区分，使用浅绿突出主要动作。 [VibeFather Tailwind 模板](https://vibefather.ai/zh/tags/tailwind)
- 3Blue1Brown 从空间如何变化解释矩阵。首页把变形和张成放在实验入口，按考研课程顺序组织学习内容。 [Linear transformations and matrices](https://www.3blue1brown.com/lessons/linear-transformations/)
- Mathigon 将数学按短章节组织，并通过交互帮助读者发现规律。课程地图为每章标明要学的内容，首页链接能操作的两个实验。 [Mathigon](https://mathigon.org/about)
- Immersive Math 用可交互图形配合线性代数章节。首页的三维入口直达向量张成实验，二维入口直达矩阵复合。 [Immersive Linear Algebra](https://immersivemath.com/ila/index.html)

## 主视觉

使用内置 ImageGen 生成玻璃几何插图，并转为 WebP，保存在 `public/linear-atlas-hero.webp`。

<details>
<summary>生成提示词</summary>

Use case: stylized-concept. Create original high-end editorial hero artwork for a Chinese linear algebra learning site. Landscape 3:2 image. A spacious deep forest-ink black-green studio, dark matte background close to #10241d with barely visible film grain. One sculptural composition made of a large translucent smoky emerald glass plane with delicate etched square grid, a second intersecting translucent dark jade plane, and one small warm pale-lime glowing sphere near their intersection. A few refined chartreuse vectors or fine straight threads extend diagonally through the planes, hinting at basis vectors and linear transformations. Physically realistic polished glass refraction, restrained soft directional light, subtle amber reflection, high-end science museum exhibition meets modern editorial design. Place the sculpture at roughly 58% across and 53% down, let it occupy around two thirds of frame, with dark edges that blend into a near-black green webpage, especially a quiet dark strip across the leftmost 15%. Clear geometric silhouette and legible green and pale lime highlights even at card size. Premium, tactile and uncluttered. No typography, no labels, no symbols, no numbers, no equations, no logos, no interface elements, no borders, no colorful neon, no extra objects.

</details>
