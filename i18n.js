(function () {
  const LANG_KEY = "cadlink3d_lang";

  // Dicionário PT -> EN (funciona em todas as páginas do site)
  const DICT_EN = {
    // --- Navbar / Geral ---
    "Demonstração": "Demo",
    "Como funciona": "How it works",
    "Entrar": "Log in",
    "Criar conta": "Sign up",
    "Sair": "Log out",
    "Copiar": "Copy",
    "Copiado!": "Copied!",
    "Fechar": "Close",
    "← Voltar ao site": "← Back to home",
    "← Voltar para o login": "← Back to login",
    "Cadastre-se grátis": "Sign up for free",
    "Suporte via WhatsApp": "WhatsApp Support",

    // --- index.html ---
    "Suplemento para SolidWorks": "SolidWorks Add-in",
    "Transforme seus desenhos técnicos em projetos interativos com um QR Code":
      "Turn your technical drawings into interactive 3D projects with a QR Code",
    "Gere o modelo 3D na nuvem, insira o QR Code na folha e compartilhe o link direto no PDF. Sem instalar programas para visualizar.":
      "Upload the 3D model to the cloud, insert the QR Code on the drawing sheet, and share the clickable link inside the PDF. No viewer software required.",
    "Ver como funciona": "See how it works",
    "Veja na prática": "See it in action",
    "Abra qualquer um dos desenhos abaixo, clique no link do rodapé ou escaneie o QR Code com o celular para explorar o modelo 3D.":
      "Open any of the drawings below, click the footer link, or scan the QR Code with your phone to explore the 3D model.",
    "Peça simples • A4": "Simple part • A4",
    "Cabo do Grampo": "Clamp Handle",
    "Folha técnica A4 com QR Code integrado ao carimbo e link clicável direto para o 3D no navegador.":
      "A4 technical sheet with QR Code integrated into the title block and a clickable link straight to the 3D browser view.",
    "Abrir PDF": "Open PDF",
    "Peça detalhada • A3": "Detailed part • A3",
    "Corpo do Grampo": "Clamp Body",
    "Desenho técnico detalhado em formato A3 pronto para conferência de geometria na usinagem.":
      "Detailed A3 technical drawing ready for geometry inspection on the shop floor.",
    "Montagem • A3": "Assembly • A3",
    "Grampo Completo": "Full Clamp Assembly",
    "Conjunto montado com QR Code permitindo girar, ocultar peças e visualizar a montagem em 3D.":
      "Complete assembly with a QR Code to rotate, hide parts, and inspect the 3D assembly in your browser.",
    "Do cadastro ao primeiro QR Code em poucos minutos.":
      "From sign-up to your first QR Code in just a few minutes.",
    "Baixe o programa": "Download the add-in",
    "Ao criar sua conta grátis, você já libera o download do instalador oficial do CAD Link 3D direto no painel.":
      "Create your free account to unlock the official CAD Link 3D installer right inside your dashboard.",
    "Instale no computador": "Install on your PC",
    "Execute o instalador rápido para adicionar o botão do CAD Link 3D diretamente na barra do SolidWorks.":
      "Run the quick installer to add the CAD Link 3D button directly to your SolidWorks toolbar.",
    "Aperte o botão": "Click the button",
    "Com o desenho aberto, clique no botão do suplemento e o QR Code 3D é gerado automaticamente na folha.":
      "With your drawing open, click the add-in button and the 3D QR Code is automatically placed on the sheet.",
    "Teste o CAD Link 3D nos seus próprios desenhos":
      "Try CAD Link 3D on your own drawings",
    "Crie sua conta grátis e comece a gerar QR Codes 3D nos seus próprios desenhos — sem cartão de crédito e com templates A4 ao A0 já inclusos no painel.":
      "Create your free account and start generating 3D QR Codes on your own drawings — no credit card required, with A4–A0 templates included in your dashboard.",
    "Instalação rápida via suplemento nativo para SolidWorks.":
      "Fast installation via native SolidWorks add-in.",
    "Criar conta grátis": "Create free account",

    // --- cadastro.html ---
    "Crie sua conta grátis e comece a usar o CAD Link 3D nos seus desenhos.":
      "Create your free account and start using CAD Link 3D on your drawings.",
    "Nome da empresa ou seu nome": "Company name or your name",
    "E-mail": "Email",
    "Senha": "Password",
    "Confirme os requisitos antes de continuar": "Confirm the requirements before continuing",
    "Meu computador possui": "My computer has an active",
    "conexão com a internet": "internet connection",
    "Utilizo": "I use",
    "SolidWorks 2026 ou superior": "SolidWorks 2026 or newer",
    "Estou ciente de que preciso": "I understand I need to",
    "atualizar os templates": "update my drawing templates",
    "para definir a posição do QR Code.": "to set the QR Code position.",
    "Já tem conta?": "Already have an account?",
    "Criando conta...": "Creating account...",

    // --- login.html ---
    "Entrar no painel": "Log in to your dashboard",
    "Acesse sua conta para consultar o status da licença e downloads.":
      "Access your account to check your license status and downloads.",
    "Esqueci minha senha": "Forgot my password",
    "Ainda não tem conta?": "Don't have an account yet?",
    "Entrando...": "Logging in...",

    // --- esqueci-senha.html ---
    "Recuperar senha": "Reset password",
    "Informe seu e-mail cadastrado para receber um código de 6 dígitos.":
      "Enter your registered email to receive a 6-digit code.",
    "Enviar código": "Send code",
    "Enviando...": "Sending...",
    "Código de 6 dígitos": "6-digit code",
    "Nova senha (mín. 6 caracteres)": "New password (min. 6 characters)",
    "Salvar nova senha": "Save new password",
    "Salvando...": "Saving...",
    "Verifique sua caixa de entrada (ou spam).": "Check your inbox (or spam folder).",

    // --- painel.html ---
    "Carregando...": "Loading...",
    "Sua chave de licença": "Your license key",
    "Use esta chave ao instalar o suplemento CAD Link 3D no SolidWorks.":
      "Use this key when installing the CAD Link 3D add-in for SolidWorks.",
    "Confirme os requisitos para liberar o download":
      "Confirm the requirements to unlock downloads",
    "Baixar instalador (CADLink3D-Setup.exe)":
      "Download installer (CADLink3D-Setup.exe)",
    "Baixar templates grátis (A4–A0)":
      "Download free templates (A4–A0)",
    "Templates completos / meus templates":
      "Full templates / my templates",
    "Ativação pendente": "Activation pending",
    "Falar no WhatsApp para ativar": "Contact on WhatsApp to activate",
    "Enviar e-mail": "Send email",
    "Templates CAD Link 3D": "CAD Link 3D Templates",
    "Escolha entre adequar os seus próprios modelos do SolidWorks ou adquirir o pacote oficial pronto da CAD Link 3D.":
      "Choose between adapting your own SolidWorks templates or purchasing the official ready-to-use CAD Link 3D pack.",
    "Como funciona a adequação dos seus templates:":
      "How custom template adaptation works:",
    "Enviar e-mail agora": "Send email now",
    "Licença Ativa": "Active License",
    "Acesso Free": "Free Access",
    "Aguardando pagamento": "Awaiting payment"
  };

  // Placeholders traduzidos
  const PLACEHOLDER_EN = {
    "Ex: Metalúrgica ABC": "e.g. Acme Engineering",
    "seuemail@empresa.com.br": "you@company.com",
    "Mínimo 6 caracteres": "Minimum 6 characters"
  };

  const textNodes = [];
  function indexTextNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentElement && node.parentElement.tagName;
      if (parentTag === "SCRIPT" || parentTag === "STYLE") continue;
      const trimmed = node.nodeValue.trim();
      if (!trimmed) continue;
      if (DICT_EN[trimmed]) {
        textNodes.push({ node, pt: trimmed, raw: node.nodeValue });
      }
    }
  }

  function applyPlaceholders(lang) {
    document.querySelectorAll("input[placeholder]").forEach((input) => {
      if (!input.dataset.ptPlaceholder) {
        input.dataset.ptPlaceholder = input.getAttribute("placeholder");
      }
      const pt = input.dataset.ptPlaceholder;
      input.setAttribute("placeholder", lang === "en" && PLACEHOLDER_EN[pt] ? PLACEHOLDER_EN[pt] : pt);
    });
  }

  function applyLang(lang) {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    textNodes.forEach(({ node, pt, raw }) => {
      const leading = raw.match(/^\s*/)[0];
      const trailing = raw.match(/\s*$/)[0];
      node.nodeValue = leading + (lang === "en" ? DICT_EN[pt] : pt) + trailing;
    });

    applyPlaceholders(lang);

    // Atualiza visual dos botões PT | EN
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.style.background = active ? "#0F172A" : "transparent";
      btn.style.color = active ? "#FFFFFF" : "#64748B";
    });
  }

  window.setCadLinkLang = function (lang) {
    localStorage.setItem(LANG_KEY, lang);
    applyLang(lang);
  };

  document.addEventListener("DOMContentLoaded", () => {
    indexTextNodes();
    const saved = localStorage.getItem(LANG_KEY) || "pt";
    applyLang(saved);
  });
})();