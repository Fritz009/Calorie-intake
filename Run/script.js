// =========================
// CALORIE CALCULATOR
// =========================

function calculate() {

    let age =
        Number(document.getElementById("age").value);

    let weight =
        Number(document.getElementById("weight").value);

    let height =
        Number(document.getElementById("height").value);

    let gender =
        document.getElementById("gender").value;

    let activity =
        Number(document.getElementById("activity").value);

    let goal =
        Number(document.getElementById("goal").value);

    if (!age || !weight || !height) {

        alert("Please fill all fields.");

        return;
    }

    let bmr;

    if (gender === "M") {

        bmr =
            10 * weight +
            6.25 * height -
            5 * age +
            5;

    } else {

        bmr =
            10 * weight +
            6.25 * height -
            5 * age -
            161;
    }

    const multipliers = {

        1: 1.2,
        2: 1.375,
        3: 1.55,
        4: 1.725,
        5: 1.9
    };

    let calories =
        bmr * multipliers[activity];

    if (goal === 1) {
        calories -= 500;
    }

    if (goal === 3) {
        calories += 500;
    }

    let protein =
        weight * 2.2;

    let fat =
        (calories * 0.25) / 9;

    let carbs =
        (calories - (protein * 4 + fat * 9)) / 4;

    document.getElementById("result").innerHTML = `

        <h3>${Math.round(calories)} kcal</h3>

        <p>Protein: ${Math.round(protein)} g</p>

        <p>Carbs: ${Math.round(carbs)} g</p>

        <p>Fat: ${Math.round(fat)} g</p>
    `;

    generateMeals();
}

// =========================
// MEAL GENERATOR
// =========================

function generateMeals() {

    const meals = [

        {
            name: "Chicken Breast",
            protein: "31g Protein",
            calories: "165 kcal"
        },

        {
            name: "Chicken Thigh",
            protein: "26g Protein",
            calories: "209 kcal"
        },

        {
            name: "Chicken Wings",
            protein: "30g Protein",
            calories: "290 kcal"
        },

        {
            name: "Ribeye Steak",
            protein: "24g Protein",
            calories: "291 kcal"
        },

        {
            name: "Tomahawk Steak",
            protein: "25g Protein",
            calories: "350 kcal"
        },

        {
            name: "Sirloin Steak",
            protein: "27g Protein",
            calories: "250 kcal"
        },

        {
            name: "Salmon",
            protein: "22g Protein",
            calories: "208 kcal"
        },

        {
            name: "Tuna",
            protein: "30g Protein",
            calories: "184 kcal"
        }
    ];

    let output = "";

    meals.forEach(meal => {

        output += `

            <div class="meal-card">

                <h3>${meal.name}</h3>

                <p>${meal.protein}</p>

                <p>${meal.calories}</p>

            </div>
        `;
    });

    document.getElementById(
        "meal-recommendations"
    ).innerHTML = output;
}

// =========================
// SAVE WORKOUTS
// =========================

function saveWorkouts() {

    localStorage.setItem(

        "workouts",

        document.getElementById(
            "workout-list"
        ).innerHTML
    );
}

// =========================
// LOAD SAVED WORKOUTS
// =========================

window.onload = function () {

    document.getElementById(
        "workout-list"
    ).innerHTML =

        localStorage.getItem("workouts") || "";
};

// =========================
// WEEKLY WORKOUT PROGRAM
// =========================

function generateWorkout(type, elementId) {

    const workouts = {

        arms: `

            <h4>Arm Day</h4>

            <p>Barbell Curl - 4x10</p>
            <p>Hammer Curl - 3x12</p>
            <p>Tricep Pushdown - 4x15</p>
            <p>Skull Crushers - 3x10</p>
        `,

        chest: `

            <h4>Chest Day</h4>

            <p>Bench Press - 4x8</p>
            <p>Incline Dumbbell Press - 4x10</p>
            <p>Chest Fly - 3x12</p>
            <p>Push Ups - 3x20</p>
        `,

        legs: `

            <h4>Leg Day</h4>

            <p>Squats - 4x8</p>
            <p>Leg Press - 4x12</p>
            <p>Romanian Deadlift - 3x10</p>
            <p>Calf Raises - 4x20</p>
        `,

        back: `

            <h4>Back Day</h4>

            <p>Deadlift - 4x5</p>
            <p>Pull Ups - 4x10</p>
            <p>Barbell Row - 4x10</p>
            <p>Lat Pulldown - 3x12</p>
        `
    };

    document.getElementById(
        elementId
    ).innerHTML = workouts[type];
}