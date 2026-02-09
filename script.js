window.addEventListener("load", ()=> {
    const counters = document.querySelectorAll(".count");
    counters.forEach(counter => {
        counter.innerText = "0";
        const update = () => {
            const target = +counter.getAttribute("data-target");
            const current = +counter.innerText;
            const inc = target / 200;
            if(current < target){
                counter.innerText = `${Math.ceil(current + inc)}`;
                setTimeout(update, 10);
            } else {
                counter.innerText = target;
            }
        }
        update();
    });
});
