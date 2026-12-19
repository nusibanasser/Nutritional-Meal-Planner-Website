// ==========================================
// 1. قاعدة البيانات (Data) - بدلاً من ملف JSON
// ==========================================
var meals = [
    {
        "id":1,
        "name":"Avocado Toast",
        "category":"Breakfast",
        "calories":250,
        "dietType":"Vegan",
        "image":"mediterranean_avocado_toast.jpg",
        "ingredients":["1 slice bread","1/2 avocado","Salt","Pepper"],
        "steps":["Toast the bread.","Mash the avocado.","Spread on toast.","Season with salat and pepper."],
        "nutrition":{
            "protein":"5g",
            "carbs":"20g",
            "fats":"15g"
        }
    },
    {
        "id":2,
        "name":"Grilled Chicken Salad",
        "category":"Lunch",
        "calories":400,
        "dietType":"High protein",
        "image":"grilled-chicken-salad-02.jpg",
        "ingredients":["Chicken breast","Lettuce","Cucmber","Olive Oil"],
        "steps":["Grill the chicken.","Chop vegetables.","Mix all in a bowl."],
        "nutrition":{
            "protein":"35g",
            "carbs":"10g",
            "fats":"12g"
        }
    },
    {
        "id":3,
        "name":"Simple Overnight Oats",
        "category":"Breakfast",
        "calories":431,
        "dietType":"Balanced diet",
        "image":"https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_1:1/k%2FPhoto%2FRecipes%2F2025-02-overnight-oats%2Fovernight-oats-484",
        "ingredients":["cup rolled oats 1/2","cup almond milk(or milk of choice)1 ","mashed banana1," ,"tbsp chia seeds 2","Optional toppings: fresh berries- nuts- a drizzle of honey."],
        "steps":["in the mason jar or a bowl, stir together the oats, almond milk, mashed banana, chia seeds ,and cinnamon.",
        "Close the jar (if using) or cover the bowl and shake well, then place in the fridge.",
        "Lat it sit overnight(or for at least4 hours).","ln the morning , top with fresh berries or nuts before enjoying."],
        "nutrition":{
            "protein":"12g",
            "carbs":"73g",
            "fats":"13g"
        }
    },
    {
        "id":4,
        "name": "Smart Turkey Koftas & Cauliflower",
        "category": "Dinner",
        "calories": 427,
        "dietType": "High Protein",
        "image": "https://media.hellofresh.com/f_auto,fl_lossy,q_auto,w_1200/hellofresh_s3/image/HF_Y24_R1034_W30_CA_RT23716-1_Mainlow-3bd6e2ad.jpg",
        "ingredients": [
            "250g Ground turkey",
            "280g Cauliflower (cut into bite-sized pieces)",
            "1 Red onion (sliced)",
            "1 tbsp Harissa spice blend",
            "2 tbsp Italian breadcrumbs",
            "1 Garlic clove (minced)",
            "28g Baby spinach",
            "3 tbsp Yogurt sauce (plain with herbs)",
            "1 tbsp Olive oil",
            "Salt and pepper"],
        "steps": [
            "Preheat oven to 400°F (200°C).",
            "On a baking sheet, toss cauliflower and onions with half the Harissa spice blend, olive oil, salt, and pepper. Roast for 14-16 mins.",
            "In a bowl, mix ground turkey with breadcrumbs, minced garlic, remaining Harissa, salt, and pepper. Roll into kofta logs.",
            "Place koftas on a separate baking sheet and roast for 12-14 mins or until cooked through.",
            "In a large bowl, toss the spinach with the roasted vegetables.",
            "Serve the koftas alongside the salad and drizzle everything with the yogurt sauce."
        ],
        "nutrition": {
            "protein": "35g",
            "carbs": "40g",
            "fats": "15g"
        }
    },
    {
        "id": 5,
        "name": "Dark Chocolate Peanut Butter Dates",
        "category": "Snacks",
        "calories": 210,
        "dietType": "Vegan",
        "image": "https://healthmylifestyle.com/wp-content/uploads/2022/04/Chocolate-Peanut-Butter-Stuffed-Dates-Featured.jpg",
        "ingredients": [
            "2 Medjool dates (pitted)",
            "1 tbsp Natural peanut butter",
            "30g Dark chocolate (melted)",
            "Pinch of sea salt"
        ],
        "steps": [
            "Slice dates and remove pits.",
            "Fill each date with peanut butter.",
            "Melt the dark chocolate in a bowl.",
            "Dip the stuffed dates into the chocolate to coat them.",
            "Sprinkle with sea salt and refrigerate for 15 mins to set."
        ],
        "nutrition": {
            "protein": "5g",
            "carbs": "35g",
            "fats": "12g"
        }
    },
    {
        "id": 6,
        "name": "Cocoa Protein Balls",
        "category": "Snacks",
        "calories": 90,
        "dietType": "Vegan",
        "image": "https://ournourishingtable.com/wp-content/uploads/2025/05/Chocolate-Bliss-Balls-4.jpg",
        "ingredients": [
            "200g Pitted dates",
            "1 tbsp Cocoa powder",
            "2 tbsp Ground almonds",
            "2-3 tbsp Shredded coconut (for coating)"
        ],
        "steps": [
            "Place dates in a food processor and pulse until they form a sticky paste.",
            "Add ground almonds and cocoa powder; blend until smooth.",
            "Roll the mixture into small bite-sized balls.",
            "Coat each ball in shredded coconut and refrigerate for 10 minutes to set."
        ],
        "nutrition": {
            "protein": "3g",
            "carbs": "14g",
            "fats": "4g"
        }
    },
    {
        "id": 7,
        "name": "Strawberry Smoothie",
        "category": "Smoothies",
        "calories": 180,
        "dietType": "Vegan",
        "image": "https://gimmedelicious.com/wp-content/uploads/2024/08/Strawberry-Banana-Smoothie-SQ.jpg",
        "ingredients": ["Strawberries", "Banana", "Almond Milk"],
        "steps": ["Blend all ingredients.", "Serve cold."],
        "nutrition": {
            "protein": "2g",
            "carbs": "30g",
            "fats": "1g"
        }
    },
    {
        "id": 8,
        "name": "Chicken Burrito Bowl",
        "category": "Lunch",
        "calories": 450,
        "dietType": "High Protein",
        "image": "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=500&q=60",
        "ingredients": [
            "150g Grilled chicken breast (cubed)",
            "1/2 cup Brown rice (cooked)",
            "1/4 cup Black beans",
            "1/4 cup Corn",
            "Salsa and lettuce"
        ],
        "steps": [
            "Place cooked rice as the base.",
            "Top with grilled chicken, beans, and corn.",
            "Add fresh salsa and lettuce.",
            "Mix and enjoy a healthy mexican bowl."
        ],
        "nutrition": {
            "protein": "35g",
            "carbs": "45g",
            "fats": "10g"
        }
    },
    {
        "id": 9,
        "name": "Lemon Herb Baked Salmon",
        "category": "Dinner",
        "calories": 380,
        "dietType": "Keto",
        "image": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=500&q=60",
        "ingredients": [
            "1 Salmon fillet (150g)",
            "1 tbsp Olive oil",
            "Lemon slices",
            "Asparagus spears",
            "Garlic and herbs (dill or parsley)"
        ],
        "steps": [
            "Preheat oven to 400°F (200°C).",
            "Place salmon and asparagus on a baking sheet.",
            "Drizzle with oil, garlic, and herbs. Top with lemon.",
            "Bake for 12-15 minutes until salmon is flaky."
        ],
        "nutrition": {
            "protein": "30g",
            "carbs": "5g",
            "fats": "22g"
        }
    },
    {
        "id": 10,
        "name": "Beef & Broccoli Stir-Fry",
        "category": "Dinner",
        "calories": 420,
        "dietType": "High Protein",
        "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=60",
        "ingredients": [
            "150g Beef strips (Halal)",
            "1 cup Broccoli florets",
            "2 tbsp Soy sauce (low sodium)",
            "1 tsp Ginger and garlic (minced)",
            "1 tsp Sesame oil"
        ],
        "steps": [
            "Stir-fry beef in a hot pan until browned.",
            "Add broccoli and splash of water to steam.",
            "Stir in soy sauce, ginger, and garlic.",
            "Cook for 2 mins until sauce thickens."
        ],
        "nutrition": {
            "protein": "38g",
            "carbs": "12g",
            "fats": "18g"
        }
    },
    {
        "id": 11,
        "name": "Lentil & Vegetable Soup",
        "category": "Lunch",
        "calories": 280,
        "dietType": "Vegan",
        "image": "https://thefirstmess.com/wp-content/uploads/2025/01/lentil-vegetable-soup-recipe-1.jpg",
        "ingredients": [
            "1 cup Red lentils",
            "1 Carrot (chopped)",
            "1 Onion (diced)",
            "Vegetable broth",
            "Cumin and turmeric"
        ],
        "steps": [
            "Sauté onions and carrots in a pot.",
            "Add lentils, spices, and broth.",
            "Simmer for 20 minutes until lentils are soft.",
            "Blend slightly for a creamy texture if desired."
        ],
        "nutrition": {
            "protein": "15g",
            "carbs": "40g",
            "fats": "4g"
        }
    },
    {
        "id": 12,
        "name": "Tropical Mango Smoothie",
        "category": "Smoothies",
        "calories": 190,
        "dietType": "Vegan",
        "image": "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=500&q=60",
        "ingredients": [
            "1 cup Frozen mango chunks",
            "1/2 cup Pineapple",
            "1 cup Coconut water",
            "1 tsp Chia seeds"
        ],
        "steps": [
            "Place all fruits in a blender.",
            "Pour in coconut water.",
            "Blend on high until smooth and creamy."
        ],
        "nutrition": {
            "protein": "2g",
            "carbs": "45g",
            "fats": "1g"
        }
    },
    {
        "id": 13,
        "name": "Peanut Butter Banana Shake",
        "category": "Smoothies",
        "calories": 320,
        "dietType": "Vegetarian",
        "image": "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=500&q=60",
        "ingredients": [
            "1 Ripe banana",
            "1 tbsp Peanut butter",
            "1 cup Milk (dairy or almond)",
            "1 scoop Whey protein (optional)"
        ],
        "steps": [
            "Add banana, peanut butter, and milk to blender.",
            "Add protein powder if using.",
            "Blend until smooth. Add ice for thickness."
        ],
        "nutrition": {
            "protein": "12g",
            "carbs": "35g",
            "fats": "14g"
        }
    }
];

//. المتغيرات والمنطق (Beginner Style)
var favs = [];
var total = 0;

// تشغيل الدالة عند تحميل الصفحة
window.onload = function() {
    render();
};

// دالة العرض والفلترة (بدائية)
function render() {
    var text = document.getElementById('searchInput').value.toLowerCase();
    var cat = document.getElementById('categoryFilter').value.toLowerCase();
    var diet = document.getElementById('dietFilter').value.toLowerCase();
    var list = document.getElementById('mealList');
    
    list.innerHTML = ""; // تنظيف القائمة

    // حلقة تكرار (For Loop)
    for (var i = 0; i < meals.length; i++) {
        var m = meals[i];

        // التحقق من البحث
        if (m.name.toLowerCase().indexOf(text) == -1) continue; 
        
        // التحقق من التصنيف
        if (cat != 'all' && m.category.toLowerCase() != cat) continue;
        
        // التحقق من الدايت
        if (diet != 'all' && m.dietType.toLowerCase().indexOf(diet) == -1) continue;

        // التحقق من المفضلة لتغيير لون الزر
        var btnColor = "btn-outline-danger";
        if (favs.includes(m.id)) {
            btnColor = "btn-danger";
        }

        // رسم الكرت باستخدام الجمع (+)
        list.innerHTML += 
        '<div class="col-md-4 col-sm-6">' +
            '<div class="card h-100 shadow-sm border-0">' +
                '<img src="' + m.image + '" class="card-img-top" style="height:200px; object-fit:cover">' +
                '<div class="card-body">' +
                    '<h5>' + m.name + '</h5>' +
                    '<div class="mb-2">' +
                         '<span class="badge bg-success me-1">' + m.calories + ' kcal</span>' +
                         '<span class="badge bg-secondary">' + m.dietType + '</span>' +
                    '</div>' +
                    '<button class="btn btn-primary btn-sm w-100 mb-2" onclick="showDetails(' + m.id + ')">Details</button>' +
                    '<button class="btn ' + btnColor + ' btn-sm w-100" onclick="addFav(' + m.id + ')">Favorite</button>' +
                '</div>' +
            '</div>' +
        '</div>';
    }
}

// دالة التنقل بين الصفحات
function showPage(id) {
    document.getElementById('home-section').classList.add('d-none');
    document.getElementById('favorites-section').classList.add('d-none');
    document.getElementById('calculator-section').classList.add('d-none');
    document.getElementById('contact-section').classList.add('d-none');

    document.getElementById(id + '-section').classList.remove('d-none');

    if(id == 'favorites') showFavs();
}

// دالة المفضلة
function addFav(id) {
    if (favs.includes(id)) {
        // حذف العنصر يدوياً
        for(var i=0; i<favs.length; i++){ 
            if(favs[i] == id) favs.splice(i, 1);
        }
    } else {
        favs.push(id);
    }
    document.getElementById('favCount').innerText = favs.length;
    render(); 
    showFavs(); 
}

function showFavs() {
    var list = document.getElementById('favList');
    list.innerHTML = "";
    // تكرار نفس كود العرض (أسلوب مبتدئ)
    for (var i = 0; i < meals.length; i++) {
        if (favs.includes(meals[i].id)) {
            list.innerHTML += 
            '<div class="col-md-4"><div class="card p-2 shadow-sm">' +
                '<img src="' + meals[i].image + '" width="100%" class="rounded">' +
                '<h5 class="mt-2">' + meals[i].name + '</h5>' +
                '<button class="btn btn-danger btn-sm w-100" onclick="addFav(' + meals[i].id + ')">Remove</button>' +
            '</div></div>';
        }
    }
}

// دالة التفاصيل
function showDetails(id) {
    var m;
    for(var i=0; i<meals.length; i++) {
        if(meals[i].id == id) m = meals[i];
    }
    
    document.getElementById('mName').innerText = m.name;
    document.getElementById('mImage').src = m.image;
    document.getElementById('mProt').innerText = m.nutrition.protein;
    document.getElementById('mCarb').innerText = m.nutrition.carbs;
    document.getElementById('mFat').innerText = m.nutrition.fats;
    
    // تحويل المصفوفة لنص HTML بسيط
    var ingHTML = "";
    for(var j=0; j<m.ingredients.length; j++) {
        ingHTML += "<li class='list-group-item'>" + m.ingredients[j] + "</li>";
    }
    document.getElementById('mIngredients').innerHTML = ingHTML;

    var stepHTML = "";
    for(var k=0; k<m.steps.length; k++) {
        stepHTML += "<li>" + m.steps[k] + "</li>";
    }
    document.getElementById('mSteps').innerHTML = stepHTML;

    new bootstrap.Modal(document.getElementById('mealModal')).show();
}

// دالة الحاسبة
function addToCalc() {
    var n = document.getElementById('calcName').value;
    var c = parseInt(document.getElementById('calcCals').value);
    
    if(n != "" && !isNaN(c)) {
        total = total + c;
        document.getElementById('calcList').innerHTML += "<li class='list-group-item'>" + n + ": " + c + " kcal</li>";
        document.getElementById('totalCals').innerText = total;
        
        // تفريغ الحقول
        document.getElementById('calcName').value = "";
        document.getElementById('calcCals').value = "";
    }
}

function clearCalc() {
    total = 0;
    document.getElementById('calcList').innerHTML = "";
    document.getElementById('totalCals').innerText = 0;
}
