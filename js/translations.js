
/* =========================================================
   FOCUS ON GOD APPAREL
   GLOBAL LANGUAGE AND TRANSLATION SYSTEM
   File: js/translations.js

   Default language: English
   Storage keys:
   - fog_language
   - fog_language_selected

   Translation attributes:
   - data-i18n
   - data-i18n-placeholder
   - data-i18n-title
   - data-i18n-aria-label
   ========================================================= */

(function () {
    "use strict";

    /* -----------------------------------------------------
       1. LANGUAGE CONFIGURATION
    ----------------------------------------------------- */

    const STORAGE_KEY = "fog_language";
    const STORAGE_SELECTED_KEY = "fog_language_selected";
    const DEFAULT_LANGUAGE = "en";

    const RTL_LANGUAGES = ["ar", "he", "fa", "ur"];

    const LANGUAGES = [
        { code: "en", name: "English", native: "English" },
        { code: "fr", name: "French", native: "Français" },
        { code: "es", name: "Spanish", native: "Español" },
        { code: "pt", name: "Portuguese", native: "Português" },
        { code: "de", name: "German", native: "Deutsch" },
        { code: "it", name: "Italian", native: "Italiano" },
        { code: "nl", name: "Dutch", native: "Nederlands" },
        { code: "sv", name: "Swedish", native: "Svenska" },
        { code: "no", name: "Norwegian", native: "Norsk" },
        { code: "da", name: "Danish", native: "Dansk" },
        { code: "fi", name: "Finnish", native: "Suomi" },
        { code: "pl", name: "Polish", native: "Polski" },
        { code: "ro", name: "Romanian", native: "Română" },
        { code: "cs", name: "Czech", native: "Čeština" },
        { code: "el", name: "Greek", native: "Ελληνικά" },
        { code: "ru", name: "Russian", native: "Русский" },
        { code: "uk", name: "Ukrainian", native: "Українська" },
        { code: "tr", name: "Turkish", native: "Türkçe" },
        { code: "ar", name: "Arabic", native: "العربية" },
        { code: "he", name: "Hebrew", native: "עברית" },
        { code: "zh-CN", name: "Chinese (Simplified)", native: "简体中文" },
        { code: "zh-TW", name: "Chinese (Traditional)", native: "繁體中文" },
        { code: "ja", name: "Japanese", native: "日本語" },
        { code: "ko", name: "Korean", native: "한국어" },
        { code: "hi", name: "Hindi", native: "हिन्दी" },
        { code: "id", name: "Indonesian", native: "Bahasa Indonesia" },
        { code: "ms", name: "Malay", native: "Bahasa Melayu" },
        { code: "sw", name: "Swahili", native: "Kiswahili" },
        { code: "af", name: "Afrikaans", native: "Afrikaans" },
        { code: "tn", name: "Setswana", native: "Setswana" },
        { code: "zu", name: "Zulu", native: "isiZulu" },
        { code: "xh", name: "Xhosa", native: "isiXhosa" },
        { code: "yo", name: "Yoruba", native: "Yorùbá" },
        { code: "fil", name: "Filipino", native: "Filipino" },
        { code: "th", name: "Thai", native: "ไทย" },
        { code: "vi", name: "Vietnamese", native: "Tiếng Việt" },
        { code: "bn", name: "Bengali", native: "বাংলা" },
        { code: "fa", name: "Persian", native: "فارسی" },
        { code: "ur", name: "Urdu", native: "اردو" }
    ];

    /* -----------------------------------------------------
       2. TRANSLATION KEYS
    ----------------------------------------------------- */

    const KEYS = [
        "home",
        "shop",
        "collections",
        "lookbook",
        "our_story",
        "journal",
        "contact",
        "account",
        "wishlist",
        "cart",
        "search",
        "menu",
        "close",
        "language",
        "select_language",
        "add_to_cart",
        "view_product",
        "view_all",
        "continue_shopping",
        "checkout",
        "remove",
        "subtotal",
        "total",
        "loading",
        "email",
        "password",
        "submit",
        "newsletter",
        "subscribe",
        "privacy",
        "terms",
        "shipping",
        "returns",
        "faq",
        "size_guide",
        "care_guide",
        "our_mission",
        "read_more",
        "back",
        "save",
        "cancel",
        "sign_in",
        "sign_out",
        "create_account",
        "forgot_password",
        "order_history",
        "track_order",
        "contact_us",
        "sold_out",
        "in_stock",
        "quantity",
        "price",
        "filter",
        "sort",
        "clear",
        "apply",
        "no_results",
        "welcome",
        "tagline",
        "brand_motto"
    ];

    /* -----------------------------------------------------
       3. ENGLISH MASTER DICTIONARY

       English is the fallback language.
       Every additional language can override these keys.
    ----------------------------------------------------- */

    const ENGLISH = {
        home: "Home",
        shop: "Shop",
        collections: "Collections",
        lookbook: "Lookbook",
        our_story: "Our Story",
        journal: "Journal",
        contact: "Contact",
        account: "Account",
        wishlist: "Wishlist",
        cart: "Shopping Bag",
        search: "Search",
        menu: "Menu",
        close: "Close",
        language: "Language",
        select_language: "Select your language",
        add_to_cart: "Add to Bag",
        view_product: "View Product",
        view_all: "View All",
        continue_shopping: "Continue Shopping",
        checkout: "Proceed to Checkout",
        remove: "Remove",
        subtotal: "Subtotal",
        total: "Total",
        loading: "Loading...",
        email: "Email Address",
        password: "Password",
        submit: "Submit",
        newsletter: "Join Our Community",
        subscribe: "Subscribe",
        privacy: "Privacy Policy",
        terms: "Terms and Conditions",
        shipping: "Shipping Information",
        returns: "Returns and Exchanges",
        faq: "Frequently Asked Questions",
        size_guide: "Size Guide",
        care_guide: "Care Guide",
        our_mission: "Our Mission",
        read_more: "Read More",
        back: "Back",
        save: "Save Changes",
        cancel: "Cancel",
        sign_in: "Sign In",
        sign_out: "Sign Out",
        create_account: "Create Account",
        forgot_password: "Forgot Password?",
        order_history: "Order History",
        track_order: "Track Your Order",
        contact_us: "Contact Us",
        sold_out: "Sold Out",
        in_stock: "In Stock",
        quantity: "Quantity",
        price: "Price",
        filter: "Filter",
        sort: "Sort By",
        clear: "Clear",
        apply: "Apply",
        no_results: "No results found.",
        welcome: "Welcome to FOCUS ON GOD.",
        tagline: "Wear Your Faith Boldly.",
        brand_motto: "I AM A CHILD OF GOD."
    };

    /* -----------------------------------------------------
       4. LANGUAGE TRANSLATION DICTIONARIES

       These are starter translations for the core interface.
       Languages without a completed dictionary use English
       as their fallback until reviewed translations are added.
    ----------------------------------------------------- */

    const TRANSLATIONS = {

        en: ENGLISH,

        fr: {
            home: "Accueil",
            shop: "Boutique",
            collections: "Collections",
            lookbook: "Lookbook",
            our_story: "Notre Histoire",
            journal: "Journal",
            contact: "Contact",
            account: "Compte",
            wishlist: "Liste de souhaits",
            cart: "Panier",
            search: "Rechercher",
            menu: "Menu",
            close: "Fermer",
            language: "Langue",
            select_language: "Choisissez votre langue",
            add_to_cart: "Ajouter au panier",
            view_product: "Voir le produit",
            view_all: "Voir tout",
            continue_shopping: "Continuer vos achats",
            checkout: "Passer à la caisse",
            remove: "Supprimer",
            subtotal: "Sous-total",
            total: "Total",
            loading: "Chargement...",
            email: "Adresse e-mail",
            password: "Mot de passe",
            submit: "Envoyer",
            newsletter: "Rejoignez notre communauté",
            subscribe: "S'abonner",
            privacy: "Politique de confidentialité",
            terms: "Conditions générales",
            shipping: "Livraison",
            returns: "Retours et échanges",
            faq: "Questions fréquentes",
            read_more: "Lire la suite",
            sign_in: "Se connecter",
            sign_out: "Se déconnecter",
            create_account: "Créer un compte",
            forgot_password: "Mot de passe oublié ?",
            welcome: "Bienvenue chez FOCUS ON GOD.",
            tagline: "Portez votre foi avec audace.",
            brand_motto: "JE SUIS UN ENFANT DE DIEU."
        },

        es: {
            home: "Inicio",
            shop: "Tienda",
            collections: "Colecciones",
            lookbook: "Lookbook",
            our_story: "Nuestra Historia",
            journal: "Revista",
            contact: "Contacto",
            account: "Cuenta",
            wishlist: "Lista de deseos",
            cart: "Bolsa de compra",
            search: "Buscar",
            menu: "Menú",
            close: "Cerrar",
            language: "Idioma",
            select_language: "Selecciona tu idioma",
            add_to_cart: "Añadir a la bolsa",
            view_product: "Ver producto",
            view_all: "Ver todo",
            continue_shopping: "Seguir comprando",
            checkout: "Finalizar compra",
            remove: "Eliminar",
            subtotal: "Subtotal",
            total: "Total",
            loading: "Cargando...",
            email: "Correo electrónico",
            password: "Contraseña",
            submit: "Enviar",
            newsletter: "Únete a nuestra comunidad",
            subscribe: "Suscribirse",
            privacy: "Política de privacidad",
            terms: "Términos y condiciones",
            shipping: "Información de envío",
            returns: "Devoluciones y cambios",
            faq: "Preguntas frecuentes",
            read_more: "Leer más",
            sign_in: "Iniciar sesión",
            sign_out: "Cerrar sesión",
            create_account: "Crear cuenta",
            forgot_password: "¿Olvidaste tu contraseña?",
            welcome: "Bienvenido a FOCUS ON GOD.",
            tagline: "Viste tu fe con valentía.",
            brand_motto: "SOY HIJO DE DIOS."
        },

        pt: {
            home: "Início",
            shop: "Loja",
            collections: "Coleções",
            lookbook: "Lookbook",
            our_story: "A Nossa História",
            journal: "Revista",
            contact: "Contacto",
            account: "Conta",
            wishlist: "Lista de desejos",
            cart: "Saco de compras",
            search: "Pesquisar",
            menu: "Menu",
            close: "Fechar",
            language: "Idioma",
            select_language: "Selecione o seu idioma",
            add_to_cart: "Adicionar ao saco",
            view_product: "Ver produto",
            view_all: "Ver tudo",
            continue_shopping: "Continuar a comprar",
            checkout: "Finalizar compra",
            remove: "Remover",
            subtotal: "Subtotal",
            total: "Total",
            loading: "A carregar...",
            email: "Endereço de e-mail",
            password: "Palavra-passe",
            submit: "Enviar",
            newsletter: "Junte-se à nossa comunidade",
            subscribe: "Subscrever",
            privacy: "Política de privacidade",
            terms: "Termos e condições",
            shipping: "Informações de envio",
            returns: "Devoluções e trocas",
            faq: "Perguntas frequentes",
            read_more: "Ler mais",
            sign_in: "Iniciar sessão",
            sign_out: "Terminar sessão",
            create_account: "Criar conta",
            forgot_password: "Esqueceu-se da palavra-passe?",
            welcome: "Bem-vindo à FOCUS ON GOD.",
            tagline: "Vista a sua fé com ousadia.",
            brand_motto: "SOU FILHO DE DEUS."
        },

        de: {
            home: "Startseite",
            shop: "Shop",
            collections: "Kollektionen",
            lookbook: "Lookbook",
            our_story: "Unsere Geschichte",
            journal: "Journal",
            contact: "Kontakt",
            account: "Konto",
            wishlist: "Wunschliste",
            cart: "Einkaufstasche",
            search: "Suchen",
            menu: "Menü",
            close: "Schließen",
            language: "Sprache",
            select_language: "Sprache auswählen",
            add_to_cart: "In den Warenkorb",
            view_product: "Produkt ansehen",
            view_all: "Alle ansehen",
            continue_shopping: "Weiter einkaufen",
            checkout: "Zur Kasse",
            remove: "Entfernen",
            subtotal: "Zwischensumme",
            total: "Gesamt",
            loading: "Wird geladen...",
            email: "E-Mail-Adresse",
            password: "Passwort",
            submit: "Absenden",
            newsletter: "Werde Teil unserer Gemeinschaft",
            subscribe: "Abonnieren",
            privacy: "Datenschutzerklärung",
            terms: "Allgemeine Geschäftsbedingungen",
            shipping: "Versandinformationen",
            returns: "Rückgabe und Umtausch",
            faq: "Häufig gestellte Fragen",
            read_more: "Mehr erfahren",
            sign_in: "Anmelden",
            sign_out: "Abmelden",
            create_account: "Konto erstellen",
            forgot_password: "Passwort vergessen?",
            welcome: "Willkommen bei FOCUS ON GOD.",
            tagline: "Trage deinen Glauben mit Stolz.",
            brand_motto: "ICH BIN EIN KIND GOTTES."
        },

        it: {
            home: "Home",
            shop: "Negozio",
            collections: "Collezioni",
            lookbook: "Lookbook",
            our_story: "La Nostra Storia",
            journal: "Journal",
            contact: "Contatti",
            account: "Account",
            wishlist: "Lista dei desideri",
            cart: "Carrello",
            search: "Cerca",
            menu: "Menu",
            close: "Chiudi",
            language: "Lingua",
            select_language: "Seleziona la tua lingua",
            add_to_cart: "Aggiungi al carrello",
            view_product: "Visualizza prodotto",
            view_all: "Visualizza tutto",
            continue_shopping: "Continua gli acquisti",
            checkout: "Procedi al pagamento",
            remove: "Rimuovi",
            subtotal: "Subtotale",
            total: "Totale",
            loading: "Caricamento...",
            email: "Indirizzo email",
            password: "Password",
            submit: "Invia",
            newsletter: "Unisciti alla nostra comunità",
            subscribe: "Iscriviti",
            privacy: "Informativa sulla privacy",
            terms: "Termini e condizioni",
            shipping: "Informazioni sulla spedizione",
            returns: "Resi e cambi",
            faq: "Domande frequenti",
            read_more: "Leggi di più",
            sign_in: "Accedi",
            sign_out: "Esci",
            create_account: "Crea un account",
            forgot_password: "Password dimenticata?",
            welcome: "Benvenuto in FOCUS ON GOD.",
            tagline: "Indossa la tua fede con coraggio.",
            brand_motto: "SONO UN FIGLIO DI DIO."
        },

        af: {
            home: "Tuis",
            shop: "Winkel",
            collections: "Versamelings",
            lookbook: "Lookbook",
            our_story: "Ons Storie",
            journal: "Joernaal",
            contact: "Kontak",
            account: "Rekening",
            wishlist: "Wenslys",
            cart: "Inkopiesak",
            search: "Soek",
            menu: "Kieslys",
            close: "Maak toe",
            language: "Taal",
            select_language: "Kies jou taal",
            add_to_cart: "Voeg by mandjie",
            view_product: "Bekyk produk",
            view_all: "Bekyk alles",
            continue_shopping: "Gaan voort met inkopies",
            checkout: "Gaan na betaalpunt",
            remove: "Verwyder",
            subtotal: "Subtotaal",
            total: "Totaal",
            loading: "Laai...",
            email: "E-posadres",
            password: "Wagwoord",
            submit: "Dien in",
            newsletter: "Sluit by ons gemeenskap aan",
            subscribe: "Teken in",
            privacy: "Privaatheidsbeleid",
            terms: "Bepalings en voorwaardes",
            shipping: "Versendingsinligting",
            returns: "Terugsendings en omruilings",
            faq: "Gereelde vrae",
            read_more: "Lees meer",
            sign_in: "Meld aan",
            sign_out: "Meld af",
            create_account: "Skep rekening",
            forgot_password: "Wagwoord vergeet?",
            welcome: "Welkom by FOCUS ON GOD.",
            tagline: "Dra jou geloof met vrymoedigheid.",
            brand_motto: "EK IS 'N KIND VAN GOD."
        },

        tn: {
            home: "Gae",
            shop: "Lebenkele",
            collections: "Dikgobokanyo",
            lookbook: "Lookbook",
            our_story: "Kgang ya Rona",
            journal: "Makasine",
            contact: "Ikgolaganye le Rona",
            account: "Akhaonto",
            wishlist: "Lenane la Dikeletso",
            cart: "Kgetse ya Theko",
            search: "Batla",
            menu: "Lenane",
            close: "Tswala",
            language: "Puo",
            select_language: "Tlhopha Puo ya Gago",
            add_to_cart: "Tsenya mo Kgetsing",
            view_product: "Bona Setlhagiswa",
            view_all: "Bona Tsotlhe",
            continue_shopping: "Tswelela ka go Reka",
            checkout: "Dira Tuelo",
            remove: "Tlosa",
            subtotal: "Palogotlhe ya Nakoana",
            total: "Palogotlhe",
            loading: "E a laisa...",
            email: "Aterese ya Imeile",
            password: "Khunololamoraba",
            submit: "Romela",
            newsletter: "Nna Leloko la Setlhopha sa Rona",
            subscribe: "Ingolise",
            privacy: "Pholisi ya Sephiri",
            terms: "Melawana le Dipeelano",
            shipping: "Tshedimosetso ya Thomelo",
            returns: "Dithomelo tse di Busediwang",
            faq: "Dipotso tse di Botlhaswa",
            read_more: "Buisa go Feta",
            sign_in: "Tsena",
            sign_out: "Tswa",
            create_account: "Tlhama Akhaonto",
            forgot_password: "O lebetse khunololamoraba?",
            welcome: "O amogetswe mo FOCUS ON GOD.",
            tagline: "Apara Tumelo ya Gago ka Bopelokgale.",
            brand_motto: "KE NGWANA WA MODIMO."
        },

        sw: {
            home: "Nyumbani",
            shop: "Duka",
            collections: "Mikusanyiko",
            lookbook: "Lookbook",
            our_story: "Hadithi Yetu",
            journal: "Jarida",
            contact: "Wasiliana",
            account: "Akaunti",
            wishlist: "Orodha ya Matamanio",
            cart: "Kikapu",
            search: "Tafuta",
            menu: "Menyu",
            close: "Funga",
            language: "Lugha",
            select_language: "Chagua lugha yako",
            add_to_cart: "Ongeza kwenye kikapu",
            view_product: "Tazama bidhaa",
            view_all: "Tazama yote",
            continue_shopping: "Endelea kununua",
            checkout: "Endelea kulipa",
            remove: "Ondoa",
            subtotal: "Jumla ndogo",
            total: "Jumla",
            loading: "Inapakia...",
            email: "Anwani ya barua pepe",
            password: "Nenosiri",
            submit: "Wasilisha",
            newsletter: "Jiunge na jumuiya yetu",
            subscribe: "Jiandikishe",
            privacy: "Sera ya faragha",
            terms: "Vigezo na masharti",
            shipping: "Maelezo ya usafirishaji",
            returns: "Marejesho na ubadilishaji",
            faq: "Maswali yanayoulizwa mara kwa mara",
            read_more: "Soma zaidi",
            sign_in: "Ingia",
            sign_out: "Toka",
            create_account: "Fungua akaunti",
            forgot_password: "Umesahau nenosiri?",
            welcome: "Karibu FOCUS ON GOD.",
            tagline: "Vaa Imani Yako kwa Ujasiri.",
            brand_motto: "MIMI NI MTOTO WA MUNGU."
        },

        zu: {
            home: "Ikhaya",
            shop: "Isitolo",
            collections: "Amaqoqo",
            lookbook: "Lookbook",
            our_story: "Indaba Yethu",
            journal: "Ijenali",
            contact: "Xhumana Nathi",
            account: "I-akhawunti",
            wishlist: "Uhlu Lwezifiso",
            cart: "Isikhwama Sokuthenga",
            search: "Sesha",
            menu: "Imenyu",
            close: "Vala",
            language: "Ulimi",
            select_language: "Khetha ulimi lwakho",
            add_to_cart: "Faka esikhwameni",
            view_product: "Buka umkhiqizo",
            view_all: "Buka konke",
            continue_shopping: "Qhubeka nokuthenga",
            checkout: "Qhubeka nokukhokha",
            remove: "Susa",
            subtotal: "Isamba esincane",
            total: "Isamba",
            loading: "Kuyalayishwa...",
            email: "Ikheli le-imeyili",
            password: "Iphasiwedi",
            submit: "Thumela",
            newsletter: "Joyina umphakathi wethu",
            subscribe: "Bhalisa",
            privacy: "Inqubomgomo yobumfihlo",
            terms: "Imigomo nemibandela",
            shipping: "Ulwazi lokuthumela",
            returns: "Ukubuyisa nokushintsha",
            faq: "Imibuzo evame ukubuzwa",
            read_more: "Funda kabanzi",
            sign_in: "Ngena ngemvume",
            sign_out: "Phuma",
            create_account: "Dala i-akhawunti",
            forgot_password: "Ukhohlwe iphasiwedi?",
            welcome: "Siyakwamukela ku-FOCUS ON GOD.",
            tagline: "Gqoka Ukholo Lwakho Ngesibindi.",
            brand_motto: "NGIYINGANE KANKULUNKULU."
        },

        xh: {
            home: "Ekhaya",
            shop: "Ivenkile",
            collections: "Iingqokelela",
            lookbook: "Lookbook",
            our_story: "Ibali Lethu",
            journal: "Ijenali",
            contact: "Qhagamshelana Nathi",
            account: "Iakhawunti",
            wishlist: "Uluhlu Lweminqweno",
            cart: "Ibhegi Yokuthenga",
            search: "Khangela",
            menu: "Imenyu",
            close: "Vala",
            language: "Ulwimi",
            select_language: "Khetha ulwimi lwakho",
            add_to_cart: "Yongeza ebhegini",
            view_product: "Jonga imveliso",
            view_all: "Jonga zonke",
            continue_shopping: "Qhubeka nokuthenga",
            checkout: "Qhubeka nentlawulo",
            remove: "Susa",
            subtotal: "Isambuku esincinci",
            total: "Isambuku",
            loading: "Kuyalayishwa...",
            email: "Idilesi ye-imeyile",
            password: "Igama lokugqitha",
            submit: "Thumela",
            newsletter: "Joyina uluntu lwethu",
            subscribe: "Bhalisa",
            privacy: "Umgaqo-nkqubo wabucala",
            terms: "Imiqathango nemimiselo",
            shipping: "Ulwazi lokuthumela",
            returns: "Ukubuyisa nokutshintsha",
            faq: "Imibuzo edla ngokubuzwa",
            read_more: "Funda ngakumbi",
            sign_in: "Ngena",
            sign_out: "Phuma",
            create_account: "Yenza iakhawunti",
            forgot_password: "Ulibele igama lokugqitha?",
            welcome: "Wamkelekile kwi-FOCUS ON GOD.",
            tagline: "Nxiba Ukholo Lwakho Ngesibindi.",
            brand_motto: "NDINGUMNTWANA KATHIXO."
        }

    };

    /* -----------------------------------------------------
       5. INITIAL LANGUAGE
    ----------------------------------------------------- */

    function getSavedLanguage() {
        try {
            const saved =
                localStorage.getItem(STORAGE_KEY) ||
                localStorage.getItem(STORAGE_SELECTED_KEY);

            if (LANGUAGES.some(language => language.code === saved)) {
                return saved;
            }
        } catch (error) {
            console.warn("FOG: Could not access saved language.", error);
        }

        return DEFAULT_LANGUAGE;
    }

    let currentLanguage = getSavedLanguage();

    /* -----------------------------------------------------
       6. TRANSLATION LOOKUP
    ----------------------------------------------------- */

    function translate(key, language = currentLanguage) {
        const selectedDictionary = TRANSLATIONS[language] || {};
        const value = selectedDictionary[key];

        if (value !== undefined) {
            return value;
        }

        return ENGLISH[key] || key;
    }

    /* -----------------------------------------------------
       7. APPLY TRANSLATIONS TO PAGE
    ----------------------------------------------------- */

    function applyTranslations(root = document) {
        const dictionary = TRANSLATIONS[currentLanguage] || {};

        const elements = root.querySelectorAll(
            "[data-i18n], " +
            "[data-i18n-placeholder], " +
            "[data-i18n-title], " +
            "[data-i18n-aria-label]"
        );

        elements.forEach(element => {

            const textKey = element.getAttribute("data-i18n");
            const placeholderKey =
                element.getAttribute("data-i18n-placeholder");
            const titleKey = element.getAttribute("data-i18n-title");
            const ariaKey =
                element.getAttribute("data-i18n-aria-label");

            if (textKey) {
                const translated = translate(textKey);

                if (element.hasAttribute("data-i18n-html")) {
                    // Only use trusted, developer-authored HTML translations.
                    element.innerHTML = translated;
                } else {
                    element.textContent = translated;
                }
            }

            if (placeholderKey) {
                element.setAttribute(
                    "placeholder",
                    translate(placeholderKey)
                );
            }

            if (titleKey) {
                element.setAttribute(
                    "title",
                    translate(titleKey)
                );
            }

            if (ariaKey) {
                element.setAttribute(
                    "aria-label",
                    translate(ariaKey)
                );
            }
        });

        updateDocumentLanguage();
        updateLanguageSelectors();
    }

    /* -----------------------------------------------------
       8. DOCUMENT LANGUAGE AND TEXT DIRECTION
    ----------------------------------------------------- */

    function updateDocumentLanguage() {
        const language = LANGUAGES.find(
            item => item.code === currentLanguage
        );

        document.documentElement.lang = currentLanguage;

        const isRTL = RTL_LANGUAGES.includes(currentLanguage);

        document.documentElement.dir = isRTL ? "rtl" : "ltr";

        document.documentElement.setAttribute(
            "data-language",
            currentLanguage
        );

        document.documentElement.classList.toggle(
            "rtl-language",
            isRTL
        );

        if (language) {
            document.documentElement.setAttribute(
                "data-language-name",
                language.name
            );
        }
    }

    /* -----------------------------------------------------
       9. LANGUAGE SELECTOR
    ----------------------------------------------------- */

    function populateLanguageSelectors() {
        const selectors = document.querySelectorAll(
            "[data-language-selector], #languageSelect"
        );

        selectors.forEach(selector => {

            if (selector.tagName !== "SELECT") {
                return;
            }

            selector.innerHTML = "";

            LANGUAGES.forEach(language => {
                const option = document.createElement("option");

                option.value = language.code;
                option.textContent =
                    `${language.native} (${language.name})`;

                selector.appendChild(option);
            });

            selector.value = currentLanguage;

            selector.addEventListener("change", function () {
                setLanguage(this.value);
            });
        });
    }

    function updateLanguageSelectors() {
        const selectors = document.querySelectorAll(
            "[data-language-selector], #languageSelect"
        );

        selectors.forEach(selector => {
            if (selector.tagName === "SELECT") {
                selector.value = currentLanguage;
            }
        });
    }

    /* -----------------------------------------------------
       10. CHANGE LANGUAGE
    ----------------------------------------------------- */

    function setLanguage(languageCode) {
        const languageExists = LANGUAGES.some(
            language => language.code === languageCode
        );

        if (!languageExists) {
            console.warn(
                "FOG: Unsupported language:",
                languageCode
            );
            return false;
        }

        currentLanguage = languageCode;

        try {
            localStorage.setItem(STORAGE_KEY, languageCode);
            localStorage.setItem(
                STORAGE_SELECTED_KEY,
                languageCode
            );
        } catch (error) {
            console.warn(
                "FOG: Could not save language preference.",
                error
            );
        }

        applyTranslations();

        document.dispatchEvent(
            new CustomEvent("fog:languageChanged", {
                detail: {
                    language: currentLanguage,
                    direction: RTL_LANGUAGES.includes(currentLanguage)
                        ? "rtl"
                        : "ltr"
                }
            })
        );

        return true;
    }

    /* -----------------------------------------------------
       11. LANGUAGE SEARCH
    ----------------------------------------------------- */

    function searchLanguages(searchTerm) {
        const term = String(searchTerm || "")
            .trim()
            .toLowerCase();

        if (!term) {
            return LANGUAGES;
        }

        return LANGUAGES.filter(language => {
            return (
                language.name.toLowerCase().includes(term) ||
                language.native.toLowerCase().includes(term) ||
                language.code.toLowerCase().includes(term)
            );
        });
    }

    /* -----------------------------------------------------
       12. GET LANGUAGE INFORMATION
    ----------------------------------------------------- */

    function getLanguage() {
        return currentLanguage;
    }

    function getLanguages() {
        return LANGUAGES.map(language => ({ ...language }));
    }

    function getDirection(language = currentLanguage) {
        return RTL_LANGUAGES.includes(language) ? "rtl" : "ltr";
    }

    function getTranslationDictionary(language = currentLanguage) {
        return {
            ...ENGLISH,
            ...(TRANSLATIONS[language] || {})
        };
    }

    /* -----------------------------------------------------
       13. DYNAMIC CONTENT TRANSLATION
    ----------------------------------------------------- */

    function translateDynamic(key, fallback = "") {
        const result = translate(key);

        return result === key ? fallback || key : result;
    }

    /* -----------------------------------------------------
       14. INITIALISE SYSTEM
    ----------------------------------------------------- */

    function initialiseTranslations() {
        populateLanguageSelectors();
        applyTranslations();

        document.dispatchEvent(
            new CustomEvent("fog:translationsReady", {
                detail: {
                    language: currentLanguage,
                    supportedLanguages: LANGUAGES.length
                }
            })
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialiseTranslations,
            { once: true }
        );
    } else {
        initialiseTranslations();
    }

    /* -----------------------------------------------------
       15. PUBLIC API
    ----------------------------------------------------- */

    window.FOGTranslations = {
        setLanguage,
        getLanguage,
        getLanguages,
        getDirection,
        translate,
        translateDynamic,
        applyTranslations,
        searchLanguages,
        getTranslationDictionary,
        initialiseTranslations,
        languages: LANGUAGES,
        keys: KEYS,
        defaultLanguage: DEFAULT_LANGUAGE,
        rtlLanguages: RTL_LANGUAGES
    };

})();
