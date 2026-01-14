const $increment = document.querySelector("#increment");
const $decrement = document.querySelector("#decrement");
const $reset = document.querySelector("#reset");
const $counter = document.querySelector("#counter");
const $message = document.querySelector("#message");

let count = Number($counter.textContent);

$increment.addEventListener("click", () => {
	count++;
	$counter.textContent = count;
	if (count > 10) window.alert("El contador ha llegado a más de 10");
});

$decrement.addEventListener("click", () => {
	if (count === 0) {
		$message.textContent =
			"No se puede decrementar cuando el contado está en 0";

		setTimeout(() => {
			$message.textContent = "";
		}, 1000);
	} else {
		count--;
		$counter.textContent = count;
	}
});

$reset.addEventListener("click", () => {
	count = 0;
	$counter.textContent = count;
});
