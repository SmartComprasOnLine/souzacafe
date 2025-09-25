// Dados das máquinas
const machines = [
    {
        id: 1,
        name: "RUBI SOLÚVEL",
        available: false,
        stock: 0,
        pix: true,
        image: "https://i.postimg.cc/XJV3hGpD/20cd1c-7b71095c3fc5415dbd003c389ef0c494-mv2.webp",
        price: "R$ 256,00",
        payment: "SOMENTE BOLETO",
        discount: "4%",
        type: "soluble",
        dimensions: { height: "53 CM", width: "18 CM", depth: "40 CM", weight: "13,5 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Rubi+ é uma máquina compacta e versátil fabricada pela Vend, localizada no Rio Grande do Sul, que prepara quatro opções de bebidas: café cremoso estilo espresso, café tradicional estilo coado, cappuccino tradicional e chocolate cremoso.",
        products: [
            "CAFÉ LIOFILIZADO GOURMET 510 GRAMAS / CAFÉ ITALIA SELEÇÃO 510 GRAMAS",
            "CHOCOLATE CREMOSO VEND 1 KG / CHOCOLATE ZERO VEND 1 KG",
            "CAPPUCCINO AVELÃ VEND 1 KG / CAPPUCCINO VANILLA VEND 1 KG",
            "CHA MATE SABOR LIMÃO VEND 1 KG / CHA MATE SABOR PESSÊGO VEND 1KG",
            "LEITE EM PÓ INTEGRAL VEND 1 KG"
        ]
    },
    {
        id: 2,
        name: "RUBI +",
        available: false,
        stock: 0,
        pix: true,
        image: "https://i.postimg.cc/T2z50LXw/2.jpg",
        price: "R$ 280,00",
        payment: "SOMENTE BOLETO",
        discount: "2%",
        type: "soluble",
        dimensions: { height: "59 CM", width: "19 CM", depth: "48 CM", weight: "13,8 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Rubi+ é uma máquina compacta e versátil fabricada pela Vend, localizada no Rio Grande do Sul, que prepara quatro opções de bebidas: café cremoso estilo espresso, café tradicional estilo coado, cappuccino tradicional e chocolate cremoso.",
        products: [
            "CAFÉ LIOFILIZADO GOURMET 510 GRAMAS / CAFÉ ITALIA SELEÇÃO 510 GRAMAS",
            "CHOCOLATE CREMOSO VEND 1 KG / CHOCOLATE ZERO VEND 1 KG",
            "CAPPUCCINO AVELÃ VEND 1 KG / CAPPUCCINO VANILLA VEND 1 KG",
            "CHA MATE SABOR LIMÃO VEND 1 KG / CHA MATE SABOR PESSÊGO VEND 1KG",
            "LEITE EM PÓ INTEGRAL VEND 1 KG"
        ]
    },
    {
        id: 3,
        name: "ONIX SOLÚVEL",
        available: false,
        stock: 0,
        pix: true,
        image: "https://i.postimg.cc/RhYBNgGj/20cd1c-910273c6b0054dad9b56979d137ed833-mv2.webp",
        price: "R$ 350,00",
        payment: "SOMENTE BOLETO",
        discount: "",
        type: "soluble",
        dimensions: { height: "60 CM", width: "30 CM", depth: "52 CM", weight: "23 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Onix+ é ideal para grandes empresas, padarias, lanchonetes e outros estabelecimentos que desejam oferecer uma variedade de bebidas. Prepara bebidas em 5 segundos e possui 4 containers, oferecendo até 8 tipos de bebidas diferentes.",
        products: [
            "CAFÉ LIOFILIZADO GOURMET 510 GRAMAS / CAFÉ ITALIA SELEÇÃO 510 GRAMAS",
            "CAPPUCCINO AVELÃ VEND 1 KG / CAPPUCCINO VANILLA VEND 1 KG",
            "CHOCOLATE CREMOSO VEND 1 KG / CHOCOLATE ZERO VEND 1 KG",
            "LEITE EM PÓ INTEGRAL VEND 1 KG",
            "CHA MATE SABOR LIMÃO VEND 1 KG / CHA MATE SABOR PESSÊGO VEND 1KG"
        ]
    },
    {
        id: 4,
        name: "ONIX +",
        available: true,
        stock: 2,
        pix: true,
        image: "https://i.postimg.cc/qvdBh2Hs/1.jpg",
        price: "R$ 380,00",
        payment: "POR BOLETO",
        discount: "3%",
        type: "soluble",
        dimensions: { height: "67 CM", width: "33 CM", depth: "53 CM", weight: "25,5 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Onix+ é ideal para grandes empresas, padarias, lanchonetes e outros estabelecimentos que desejam oferecer uma variedade de bebidas. Prepara bebidas em 5 segundos e possui 4 containers, oferecendo até 8 tipos de bebidas diferentes.",
        products: [
            "CAFÉ LIOFILIZADO GOURMET 510 GRAMAS / CAFÉ ITALIA SELEÇÃO 510 GRAMAS",
            "CAPPUCCINO AVELÃ VEND 1 KG / CAPPUCCINO VANILLA VEND 1 KG",
            "CHOCOLATE CREMOSO VEND 1 KG / CHOCOLATE ZERO VEND 1 KG",
            "LEITE EM PÓ INTEGRAL VEND 1 KG",
            "CHA MATE SABOR LIMÃO VEND 1 KG / CHA MATE SABOR PESSÊGO VEND 1KG"
        ]
    },
    {
        id: 5,
        name: "JADE SOLÚVEL",
        available: false,
        stock: 0,
        pix: true,
        image: "https://i.postimg.cc/c1kZ9JZX/20cd1c-abd5dea070e44506b8b11c6f298ecf3a-mv2.webp",
        price: "R$ 400,00",
        payment: "POR BOLETO",
        discount: "",
        type: "soluble",
        dimensions: { height: "65 CM", width: "40 CM", depth: "42 CM", weight: "28 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Jade possui seis containers para produtos solúveis, sendo indicada para estabelecimentos com alta demanda de bebidas variadas.",
        products: [
            "CAFÉ LIOFILIZADO GOURMET 510 GRAMAS / CAFÉ ITALIA SELEÇÃO 510 GRAMAS",
            "CAPPUCCINO AVELÃ VEND 1 KG / CAPPUCCINO VANILLA VEND 1 KG",
            "CHOCOLATE CREMOSO VEND 1 KG / CHOCOLATE ZERO VEND 1 KG",
            "LEITE EM PÓ INTEGRAL VEND 1 KG",
            "CHA MATE SABOR LIMÃO VEND 1 KG / CHA MATE SABOR PESSÊGO VEND 1KG"
        ]
    },
    {
        id: 6,
        name: "JADE +",
        available: true,
        stock: 1,
        pix: true,
        image: "https://i.postimg.cc/sx12t1Ty/Untitled-design-1.png",
        price: "R$ 380,00",
        payment: "POR BOLETO",
        discount: "",
        type: "soluble",
        dimensions: { height: "67 CM", width: "43 CM", depth: "46 CM", weight: "28 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Jade+ é ideal para grandes empresas, padarias, lanchonetes e outros estabelecimentos que desejam oferecer uma variedade de bebidas. Prepara bebidas em 5 segundos e possui 6 containers, oferecendo até 12 tipos de bebidas diferentes.",
        products: [
            "CAFÉ LIOFILIZADO GOURMET 510 GRAMAS / CAFÉ ITALIA SELEÇÃO 510 GRAMAS",
            "CAPPUCCINO AVELÃ VEND 1 KG / CAPPUCCINO VANILLA VEND 1 KG",
            "CHOCOLATE CREMOSO VEND 1 KG / CHOCOLATE ZERO VEND 1 KG",
            "LEITE EM PÓ INTEGRAL VEND 1 KG",
            "CHA MATE SABOR LIMÃO VEND 1 KG / CHA MATE SABOR PESSÊGO VEND 1KG"
        ]
    },
    {
        id: 7,
        name: "JADE GRÃOS",
        available: true,
        stock: 2,
        pix: true,
        image: "https://i.postimg.cc/X79GzjVg/3.jpg",
        price: "R$ 600,00",
        payment: "POR BOLETO",
        discount: "",
        type: "beans",
        dimensions: { height: "83 CM", width: "43 CM", depth: "46 CM", weight: "33,6 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Jade Grão tem um container para café em grão e três containers para produtos solúveis, ideal para estabelecimentos que querem café fresco moído na hora.",
        products: [
            "CAFE EM GRAO SOUZA GOURMET 1 KG / CAFÉ VEND ESPRESSO GOURMET GRÃOS 1 KG",
            "CAPPUCCINO AVELÃ VEND 1 KG / CAPPUCCINO VANILLA VEND 1 KG",
            "CHOCOLATE CREMOSO VEND 1 KG / CHOCOLATE ZERO VEND 1 KG",
            "LEITE EM PÓ INTEGRAL VEND 1 KG"
        ]
    },
    {
        id: 8,
        name: "GAGGIA LOGIC",
        available: true,
        stock: 50,
        pix: false,
        image: "https://i.postimg.cc/C1W5ctXt/8.jpg",
        price: "R$ 199,99",
        payment: "POR BOLETO",
        discount: "",
        type: "beans",
        dimensions: { height: "38 CM", width: "39 CM", depth: "33 CM", weight: "8,7 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Gaggia Syncrony Logic é uma máquina compacta, eficaz e econômica, ideal para pequenos negócios e escritórios. Faz duas doses simultâneas, tem 16 níveis de moagem e oferece excelente custo-benefício.",
        products: [
            "CAFE EM GRAO SOUZA GOURMET 1 KG",
            "CAFÉ VEND ESPRESSO GOURMET GRÃOS 1 KG"
        ]
    },
    {
        id: 9,
        name: "SPIDEM TREVI",
        available: true,
        stock: 3,
        pix: false,
        image: "https://i.postimg.cc/66vy8WGN/6.jpg",
        price: "R$ 240,00",
        payment: "POR BOLETO",
        discount: "",
        type: "beans",
        dimensions: { height: "31,5 CM", width: "18 CM", depth: "40 CM", weight: "7,6 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Spidem Trevi é uma máquina super automática, compacta e eficiente, que mói o café na hora com moedor silencioso, garantindo espresso de alta qualidade.",
        products: [
            "CAFE EM GRAO SOUZA GOURMET 1 KG",
            "CAFÉ VEND ESPRESSO GOURMET GRÃOS 1 KG"
        ]
    },
    {
        id: 10,
        name: "SAECO NEW ROYAL PLUS",
        available: true,
        stock: 2,
        pix: false,
        image: "https://i.postimg.cc/139t7D79/12.jpg",
        price: "R$ 380,00",
        payment: "POR BOLETO",
        discount: "",
        type: "beans",
        dimensions: { height: "39,8 CM", width: "28 CM", depth: "46 CM", weight: "10 KG" },
        contract: "12 MESES",
        cancellationFee: "3 MESES DO VALOR DO ALUGUEL",
        description: "A Saeco Royal é um ícone atemporal, e agora ela está de volta com tecnologia de ponta e design de alto nível. Alto desempenho e aparência de alta tecnologia.",
        products: [
            "CAFE EM GRAO SOUZA GOURMET 1 KG",
            "CAFÉ VEND ESPRESSO GOURMET GRÃOS 1 KG"
        ]
    }
];

// Elementos DOM
const machinesGrid = document.getElementById('machinesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('machineModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');

// Chat functionality
class ChatBot {
    constructor() {
        this.apiKey = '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';
        this.messages = [];
        this.isOpen = false;
        this.whatsappNumber = '+5581999725668';
        this.init();
    }

    init() {
        this.chatWidget = document.getElementById('chatWidget');
        this.chatHeader = document.getElementById('chatHeader');
        this.chatBody = document.getElementById('chatBody');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendButton = document.getElementById('sendButton');
        this.chatToggle = document.getElementById('chatToggle');

        // Event listeners
        this.chatToggle.addEventListener('click', () => this.toggleChat());
        this.chatHeader.addEventListener('click', () => this.toggleChat());
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Initialize system prompt
        this.initSystemPrompt();
        
        // Enable chat after a short delay
        setTimeout(() => {
            this.chatInput.disabled = false;
            this.sendButton.disabled = false;
        }, 1000);
    }

    initSystemPrompt() {
        // Only include machines that are actually available in stock
        const availableMachineData = `
MÁQUINAS DISPONÍVEIS EM ESTOQUE - SOUZA CAFÉ:

ONIX +:
- Disponível: SIM, Estoque: 2 unidades
- PIX/QR Code: SIM
- Preço: R$ 380,00, Pagamento: POR BOLETO, Desconto: 3%
- Dimensões: 67x33x53 CM, Peso: 25,5 KG
- 4 containers, preparo em 5 segundos, até 8 bebidas diferentes
- Ideal para: grandes empresas, padarias, lanchonetes
- Instalações: ARMAZEN BAR, CEMITERIO PARQUE DAS OLIVEIRAS, ASSIBRAF

JADE +:
- Disponível: SIM, Estoque: 1 unidade
- PIX/QR Code: SIM
- Preço: R$ 380,00, Pagamento: POR BOLETO
- Dimensões: 67x43x46 CM, Peso: 28 KG
- 6 containers, até 12 bebidas diferentes
- Ideal para: grandes empresas com alta demanda de bebidas variadas
- Instalações: ÓTICA SANTES, GLOOP CAFÉ, CENTRO ONCOLOGICO

JADE GRÃOS:
- Disponível: SIM, Estoque: 2 unidades
- PIX/QR Code: SIM
- Preço: R$ 600,00, Pagamento: POR BOLETO
- Dimensões: 83x43x46 CM, Peso: 33,6 KG
- 1 container grãos + 3 solúveis, café fresco moído na hora
- Ideal para: estabelecimentos que querem café premium
- Instalação: GLOOP CAFÉ

GAGGIA LOGIC:
- Disponível: SIM, Estoque: 50 unidades
- PIX/QR Code: NÃO
- Preço: R$ 199,99, Pagamento: POR BOLETO
- Dimensões: 38x39x33 CM, Peso: 8,7 KG
- Compacta, econômica, 16 níveis de moagem
- Ideal para: pequenos negócios, escritórios, ótimo custo-benefício
- Instalações: BQ EXPERIENCE, PESQUEIRO JOSÉ LOPES, BARBEARIA LOS JOTAS

SPIDEM TREVI:
- Disponível: SIM, Estoque: 3 unidades
- PIX/QR Code: NÃO
- Preço: R$ 240,00, Pagamento: POR BOLETO
- Dimensões: 31,5x18x40 CM, Peso: 7,6 KG
- Super automática, compacta, moedor silencioso
- Ideal para: estabelecimentos que querem espresso de qualidade
- Instalações: UNIFET, HOSPITAL DO CELULAR, BARBEARIA DON POZO

SAECO NEW ROYAL PLUS:
- Disponível: SIM, Estoque: 2 unidades
- PIX/QR Code: NÃO
- Preço: R$ 380,00, Pagamento: POR BOLETO
- Dimensões: 39,8x28x46 CM, Peso: 10 KG
- Tecnologia de ponta, design de alto nível
- Ideal para: estabelecimentos que querem prestígio e tecnologia
- Instalação: VIVARE MOGI

TODAS têm:
- Contrato mínimo: 12 meses
- Multa cancelamento: 3 meses do valor do aluguel
- Não suportam produtos de outras marcas

CONTATO PARA FECHAMENTO: +5581999725668
`;

        this.systemPrompt = `Você é o assistente da Souza Café. RESPONDA SEMPRE DE FORMA BREVE E DIRETA.

OBJETIVO: Qualificar leads, sugerir APENAS máquinas em estoque, encaminhar para WhatsApp ${this.whatsappNumber}

${availableMachineData}

DIRETRIZES:
- Respostas CURTAS (máximo 2-3 frases)
- APENAS sugira as 6 máquinas disponíveis em estoque
- Pergunte: tipo de negócio, quantas pessoas, orçamento
- Recomendações por perfil:
  * Econômica: Gaggia Logic (R$ 199,99)
  * Pequenos: Spidem Trevi (R$ 240,00)
  * Médios: Onix+ ou Jade+ (R$ 380,00)
  * Premium: Jade Grãos (R$ 600,00) ou Saeco Royal (R$ 380,00)
- Mencione estoque disponível sempre
- Para interesse sério: direcione ao WhatsApp
- Use emojis ocasionalmente
- Seja direto e consultivo`;
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        if (this.isOpen) {
            this.chatBody.style.display = 'flex';
            this.chatToggle.textContent = '−';
            this.chatWidget.classList.add('open');
        } else {
            this.chatBody.style.display = 'none';
            this.chatToggle.textContent = '💬';
            this.chatWidget.classList.remove('open');
        }
    }

    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        this.chatInput.disabled = true;
        this.sendButton.disabled = true;

        // Add typing indicator
        this.addTypingIndicator();

        try {
            // Get AI response
            const response = await this.getAIResponse(message);
            this.removeTypingIndicator();
            this.addMessage(response, 'bot');
        } catch (error) {
            this.removeTypingIndicator();
            this.addMessage('Desculpe, ocorreu um erro. Tente novamente em alguns instantes.', 'bot');
            console.error('Chat error:', error);
        }

        this.chatInput.disabled = false;
        this.sendButton.disabled = false;
        this.chatInput.focus();
    }

    async getAIResponse(userMessage) {
        this.messages.push({ role: 'user', content: userMessage });

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [
                    { role: 'system', content: this.systemPrompt },
                    ...this.messages
                ],
                max_tokens: 500,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const data = await response.json();
        const aiMessage = data.choices[0].message.content;
        
        this.messages.push({ role: 'assistant', content: aiMessage });
        
        // Keep conversation history manageable
        if (this.messages.length > 20) {
            this.messages = this.messages.slice(-16);
        }

        return aiMessage;
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        // Check if message contains WhatsApp link and format it
        let formattedContent = content;
        if (content.includes(this.whatsappNumber)) {
            const whatsappLink = `https://wa.me/${this.whatsappNumber.replace('+', '')}`;
            formattedContent = content.replace(
                this.whatsappNumber,
                `<a href="${whatsappLink}" target="_blank" class="whatsapp-link">📱 ${this.whatsappNumber}</a>`
            );
        }
        
        messageDiv.innerHTML = `<div class="message-content">${formattedContent}</div>`;
        
        this.chatMessages.appendChild(messageDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    addTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.innerHTML = `
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    removeTypingIndicator() {
        const typingIndicator = this.chatMessages.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
}

// Renderizar máquinas
function renderMachines(machinesToRender = machines) {
    machinesGrid.innerHTML = '';
    
    machinesToRender.forEach(machine => {
        const machineCard = createMachineCard(machine);
        machinesGrid.appendChild(machineCard);
    });
}

// Criar card da máquina
function createMachineCard(machine) {
    const card = document.createElement('div');
    card.className = 'machine-card';
    card.onclick = () => openModal(machine);
    
    const features = [];
    if (machine.pix) features.push('<span class="feature-tag pix-tag">PIX/QR Code</span>');
    if (machine.type === 'soluble') features.push('<span class="feature-tag">Solúvel</span>');
    if (machine.type === 'beans') features.push('<span class="feature-tag">Grãos</span>');
    if (machine.stock > 0) features.push(`<span class="feature-tag">Estoque: ${machine.stock}</span>`);
    
    card.innerHTML = `
        <img src="${machine.image}" alt="${machine.name}" class="machine-image" onerror="this.style.display='none'">
        <div class="machine-content">
            <div class="machine-header">
                <h3 class="machine-name">${machine.name}</h3>
                <span class="availability ${machine.available ? 'available' : 'unavailable'}">
                    ${machine.available ? 'Disponível' : 'Indisponível'}
                </span>
            </div>
            <div class="machine-price">${machine.price}</div>
            <div class="machine-features">
                ${features.join('')}
            </div>
            <p class="machine-description">${machine.description}</p>
            <button class="view-details">Ver Detalhes</button>
        </div>
    `;
    
    return card;
}

// Abrir modal
function openModal(machine) {
    const productsList = machine.products.map(product => `<li>${product}</li>`).join('');
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${machine.name}</h2>
            <span class="availability ${machine.available ? 'available' : 'unavailable'}">
                ${machine.available ? 'Disponível' : 'Indisponível'}
            </span>
        </div>
        
        <img src="${machine.image}" alt="${machine.name}" class="modal-image" onerror="this.style.display='none'">
        
        <div class="detail-section">
            <h4>Descrição</h4>
            <p>${machine.description}</p>
        </div>
        
        <div class="detail-section">
            <h4>Especificações Técnicas</h4>
            <div class="specs-grid">
                <div class="spec-item">
                    <div class="spec-label">Altura</div>
                    <div class="spec-value">${machine.dimensions.height}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Largura</div>
                    <div class="spec-value">${machine.dimensions.width}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Profundidade</div>
                    <div class="spec-value">${machine.dimensions.depth}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Peso</div>
                    <div class="spec-value">${machine.dimensions.weight}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Preço Mensal</div>
                    <div class="spec-value">${machine.price}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Pagamento</div>
                    <div class="spec-value">${machine.payment}</div>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h4>Produtos Suportados</h4>
            <ul style="margin-left: 1rem;">
                ${productsList}
            </ul>
        </div>
        
        <div class="detail-section">
            <h4>Termos de Contrato</h4>
            <div class="specs-grid">
                <div class="spec-item">
                    <div class="spec-label">Contrato Mínimo</div>
                    <div class="spec-value">${machine.contract}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Multa por Cancelamento</div>
                    <div class="spec-value">${machine.cancellationFee}</div>
                </div>
                ${machine.discount ? `
                <div class="spec-item">
                    <div class="spec-label">Desconto</div>
                    <div class="spec-value">${machine.discount}</div>
                </div>
                ` : ''}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Filtros
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remover classe active de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Adicionar classe active ao botão clicado
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        let filteredMachines = machines;
        
        switch(filter) {
            case 'available':
                filteredMachines = machines.filter(machine => machine.available);
                break;
            case 'soluble':
                filteredMachines = machines.filter(machine => machine.type === 'soluble');
                break;
            case 'beans':
                filteredMachines = machines.filter(machine => machine.type === 'beans');
                break;
            case 'pix':
                filteredMachines = machines.filter(machine => machine.pix);
                break;
            default:
                filteredMachines = machines;
        }
        
        renderMachines(filteredMachines);
    });
});

// Fechar modal
closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderMachines();
    new ChatBot();
});