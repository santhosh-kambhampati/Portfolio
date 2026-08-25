const hangingObject = document.getElementById("hangingObject");
const chain = hangingObject.querySelector(".chain");
const links = hangingObject.querySelectorAll(".Chain-link");

let angle = 0;
let velocity = 0;

let previousTime = performance.now();

let isBursting = false;
let burstTimer = 0;

let idleTime = 0;


/* ==============================
   PHYSICS SETTINGS
================================ */

const IDLE_ANGLE = 4;

const SPRING = 7;
const DAMPING = 2.8;

const BURST_DAMPING = 0.75;


/* ==============================
   CLICK / TAP
================================ */

hangingObject.addEventListener("pointerdown", () => {

    isBursting = true;

    burstTimer = 0;

    /*
       Alternate the direction every tap.
       This makes the interaction feel less predictable.
    */

    const direction = angle >= 0 ? -1 : 1;

    /*
       Huge impulse.
       This creates the dramatic swing.
    */

    velocity += direction * 1150;
});


/* ==============================
   ANIMATION
================================ */

function animate(time) {

    const dt = Math.min(
        (time - previousTime) / 1000,
        0.033
    );

    previousTime = time;

    idleTime += dt;

    if (isBursting) {

        burstTimer += dt;

        /*
           Spring physics

           The tag tries to return to
           its natural hanging position.
        */

        const force = -SPRING * angle;

        velocity += force * dt;

        velocity *= Math.pow(
            BURST_DAMPING,
            dt
        );

        angle += velocity * dt;


        /*
           Once the violent movement has
           mostly settled, return to idle.
        */

        if (
            burstTimer > 3 &&
            Math.abs(velocity) < 8 &&
            Math.abs(angle) < 8
        ) {

            isBursting = false;

            velocity = 0;
            angle = 0;
        }

    } else {

        /*
           Gentle automatic swinging
        */

        const idleTarget =
            Math.sin(idleTime * 1.8) * IDLE_ANGLE;

        const force =
            (idleTarget - angle) * 3;

        velocity += force * dt;

        velocity *= Math.pow(0.88, dt);

        angle += velocity * dt;
    }


    /* ==============================
       TAG ROTATION
    ============================== */

    hangingObject.style.transform =
        `translateX(-50%) rotate(${angle}deg)`;


    /* ==============================
       CHAIN BENDING
    ============================== */

    const intensity = Math.min(
        Math.abs(angle) / 180,
        1
    );

    /*
       More angle = more chain bending.
    */

    const direction =
        angle >= 0 ? 1 : -1;


    /*
       Overall chain follows the movement,
       but each link bends progressively.
    */

    chain.style.transform =
        `rotate(${angle * 0.18}deg)`;


    links.forEach((link, index) => {

        const progress =
            (index + 1) / links.length;

        const bend =
            direction *
            intensity *
            35 *
            progress;

        const baseRotation =
            index % 2 === 0 ? 0 : 90;

        link.style.transform =
            `rotate(${baseRotation + bend}deg)`;
    });


    requestAnimationFrame(animate);
}


requestAnimationFrame(animate);