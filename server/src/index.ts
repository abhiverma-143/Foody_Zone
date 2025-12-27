import express from "express";
import path from "path";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use("/images", express.static(path.join(__dirname, "../public/images")));

app.get("/", (req, res) => {
  console.log(path.join(__dirname, "../public"));
  const foodData = [
    {
      name: "Boilded Egg",
      price: 10,
      text: "Freshly boiled eggs, rich in protein and essential nutrients—perfect for a healthy, wholesome meal.",
      image: "/images/egg.png",
      type: "breakfast",
    },
    {
      name: "RAMEN",
      price: 25,
      text: "A comforting bowl of ramen with rich, savory broth, tender noodles, and flavorful toppings for a satisfying, soul-warming meal.🍜",
      image: "/images/ramen.png",
      type: "lunch",
    },
    {
      name: "GRILLED CHICKEN",
      price: 45,
      text: "Juicy, tender grilled chicken marinated in aromatic spices and flame-grilled to perfection for a smoky, delicious flavor.",
      image: "/images/chicken.png",
      type: "dinner",
    },
    {
      name: "CAKE",
      price: 18,
      text: "Soft, moist cake baked to perfection with rich flavor and a delightful melt-in-your-mouth texture.",
      image: "/images/cake.png",
      type: "breakfast",
    },
    {
      name: "BURGER",
      price: 23,
      text: "A juicy, flavorful burger stacked with a tender patty, fresh veggies, and savory sauces inside a soft bun.",
      image: "/images/burger.png",
      type: "lunch",
    },
    {
      name: "PANCAKE",
      price: 25,
      text: "Fluffy, golden pancakes served warm with a light, airy texture and a deliciously comforting taste.",
      image: "/images/pancake.png",
      type: "dinner",
    },
  ];

  res.json(foodData);
});

app.listen(9000, () => {
  console.log("Server is running on port 9000");
});
