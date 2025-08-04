const payBtn = document.querySelector(".btn-buy");

payBtn.addEventListener("click", () => {
    // Converte o total de string para número corretamente
    const totalPriceElement = document.querySelector('.total-price').innerText;
    const total = parseFloat(totalPriceElement.replace("R$", "").replace(",", ".").trim());

    // Verifica se o total é um número válido antes de continuar
    if (isNaN(total)) {
        console.log("Erro: Total inválido");
        return;
    }

    // Adiciona o total ao localStorage
    localStorage.setItem('cartTotal', total.toFixed(2));
    
});

document.querySelector('.btn-buy').addEventListener('click', () => {
    window.location.href = 'pagamento.html';
});






