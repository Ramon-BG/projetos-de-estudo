let botao = document.querySelector(".botao-gerar")
let chave = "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"
let endereco = "https://api.groq.com/openai/v1/chat/completions"


async function gerarCodigo() {
    let textoUsuario = document.querySelector(".caixa-texto").value
    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".bloco-execucao-codigo")

    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer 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" 
        },
        body: JSON.stringify({ 
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: "Você é um gerador de código HTML e CSS. Responda apenas com código puro. NUNCA use crases, markdown ou explicações. Formato: primeiro <style> com CSS, depois o HTML. Siga EXATAMENTE o que o usuário pedir. Se pedir algo quicando, use translateY no @keyframes. Se pedir algo girando, use o rotate.",
                },
                {
                    role: "user",
                    content: textoUsuario
                }
            ]
        })
    })

    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content

    blocoCodigo.textContent = resultado
    resultadoCodigo.srcdoc = resultado

    console.log(dados)

}

botao.addEventListener("click", gerarCodigo)
