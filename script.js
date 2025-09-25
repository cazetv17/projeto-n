// A data no formato: Ano, Mês (0=Janeiro, 1=Fevereiro...), Dia
// EX: 15 de Outubro de 2023 seria: 2023, 9, 15
const DATA_INICIAL = new Date(2025, 8, 7); // 🚨 ALVO DE ATENÇÃO: ALTERE ESTA LINHA!

// Elemento onde o tempo será exibido
const cronometroElemento = document.getElementById('cronometro');
const dataInicioElemento = document.getElementById('data-inicio');

// Exibe a data de início formatada
dataInicioElemento.textContent = `Em ${DATA_INICIAL.toLocaleDateString('pt-BR')}`;

function calcularTempo() {
    // Pega o momento atual
    const agora = new Date();
    
    // Calcula a diferença em milissegundos
    const diferenca = agora.getTime() - DATA_INICIAL.getTime();

    // ---------------------------------------------
    // Converte os milissegundos para dias, horas, minutos e segundos
    // ---------------------------------------------
    
    // Constantes de conversão
    const msPorDia = 1000 * 60 * 60 * 24;
    const msPorHora = 1000 * 60 * 60;
    const msPorMinuto = 1000 * 60;
    const msPorSegundo = 1000;

    // Calcula os dias
    const dias = Math.floor(diferenca / msPorDia);
    
    // Calcula o resto das horas, minutos e segundos
    const restoHoras = diferenca % msPorDia;
    const horas = Math.floor(restoHoras / msPorHora);
    
    const restoMinutos = restoHoras % msPorHora;
    const minutos = Math.floor(restoMinutos / msPorMinuto);
    
    const restoSegundos = restoMinutos % msPorMinuto;
    const segundos = Math.floor(restoSegundos / msPorSegundo);

    // ---------------------------------------------
    // Monta a string de exibição
    // ---------------------------------------------

    const tempoFormatado = 
        `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos.`;

    // Atualiza o conteúdo do cronômetro na página
    cronometroElemento.textContent = tempoFormatado;
}

// Chama a função imediatamente para preencher o cronômetro
calcularTempo();

// Atualiza o cronômetro a cada 1 segundo (1000 milissegundos)
setInterval(calcularTempo, 1000); 

console.log('Cronômetro de amor ativado!');