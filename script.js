function updateCount() {
    const checkboxes = document.querySelectorAll("input[type='checkbox']");
    const checked = document.querySelectorAll("input[type='checkbox']:checked");

    document.getElementById("statusText").textContent =
        `${checked.length} de ${checkboxes.length} itens concluídos`;
}
