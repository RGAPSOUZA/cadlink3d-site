(function () {
  const LANG_KEY = "cadlink3d_lang";

  // Dicionário PT -> EN (funciona em index.html, cadastro.html, login.html e painel.html)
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

    // --- index.html ---
    "Suplemento para SolidWorks": "SolidWorks Add-in",
    "Transforme seus desenhos técnicos em projetos interativos com um QR Code":
      "Turn your technical drawings into interactive 3D projects with a QR Code",
    "Gere o modelo 3D na nuvem, insira o QR Code na folha e compartilhe o link direto no PDF. Sem instalar programas para visualizar.":
      "Upload the 3D model to the cloud, insert the QR Code on the drawing sheet, and share the clickable link inside the PDF. No viewer software required.",
    "Testar grátis (3 desenhos)": "Try free (3 drawings)",
    "Criar conta grátis (Plano Free)": "Create free account (Free Plan)",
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
    "Crie sua conta grátis e faça um teste com 3 desenhos — sem cartão de crédito e com templates A4 a A0 já inclusos no painel.":
      "Create your free account and try it on 3 drawings — no credit card required, with ready-to-use templates in your dashboard.",
    "Crie sua conta grátis e faça um teste com 3 desenhos — sem cartão de crédito e com template A3 pronto para testar.":
      "Create your free account and try it on 3 drawings — no credit card required, with a ready-to-use A3 template.",
    "Criar conta grátis": "Create free account",
    "Instalação rápida via suplemento nativo para SolidWorks.":
      "Fast installation via native SolidWorks add-in.",

    // --- cadastro.html / login.html ---
    "Criar conta no CAD Link 3D": "Create your CAD Link 3D account",
    "Acessar sua conta": "Log in to your account",
    "Nome da empresa": "Company name",
    "E-mail": "Email",
    "Senha": "Password",
    "Confirmar senha": "Confirm password",
    "Esqueci minha senha": "Forgot my password",
    "Já tem conta?": "Already have an account?",
    "Ainda não tem conta?": "Don't have an account yet?",
    "Entrar na conta": "Log in",

    // --- painel.html ---
    "Carregando...": "Loading...",
    "Sua chave de licença": "Your license key",
    "Use esta chave ao instalar o suplemento CAD Link 3D no SolidWorks.":
      "Use this key when installing the CAD Link 3D add-in for SolidWorks.",
    "Confirme os requisitos para liberar o download":
      "Confirm the requirements to unlock downloads",
    "Meu computador possui conexão com a internet.":
      "My computer has an active internet connection.",
    "Utilizo SolidWorks 2026 ou superior.":
      "I use SolidWorks 2026 or newer.",
    "Estou ciente de que preciso atualizar os templates para definir a posição do QR Code.":
      "I understand I need to update my drawing templates to set the QR Code position.",
    "Baixar instalador (CADLink3D-Setup.exe)":
      "Download installer (CADLink3D-Setup.exe)",
    "Baixar templates grátis (A4–A0)":
      "Download free templates (A4–A0)",
    "Baixar template de teste (A3)":
      "Download trial template (A3)",
    "Quero utilizar meus templates atuais":
      "I want to use my own templates",
    "Ativação pendente": "Activation pending",
    "Falar no WhatsApp para ativar": "Contact on WhatsApp to activate",
    "Enviar e-mail": "Send email",
    "Licença Ativa": "Active License",
    "Aguardando pagamento": "Awaiting payment",
    "Usar meus templates atuais": "Use my current templates",
    "Enviar e-mail agora": "Send email now"
  };

  // Guarda o texto original em PT de cada nó de texto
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

  function applyLang(lang) {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    textNodes.forEach(({ node, pt, raw }) => {
      const leading = raw.match(/^\s*/)[0];
      const trailing = raw.match(/\s*$/)[0];
      node.nodeValue = leading + (lang === "en" ? DICT_EN[pt] : pt) + trailing;
    });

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