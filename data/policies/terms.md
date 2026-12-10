<body class="body-article contrast">
  <div class="w-embed">
    <style>
      .bottom-nav_blur {
        background-color: #1c1c1c;
      }
      .bottom-dd_toggle {
        color: white;
      }
      .bottom-nav {
        color: white;
      }
      .body-article .bottom_nav_line {
        background-color: #808081;
      }
      .body-article .toggle-wrapper {
        border-color: #808081;
      }
      .nav_brand_main-logo,
      .nav_burger_trigger,
      .nav_dd_arrow-wr-white {
        display: none;
      }
      .nav_brand_main-black-logo,
      .nav_burger_trigger-black,
      .nav_dd_arrow-wr-black {
        display: flex;
      }
      .text-category {
        color: #000;
      }
      .article_author_job-2 {
        color: #000;
        opacity: 50%;
      }
      .body-article.contrast .toggle-light-icon {
        color: #000;
      }
      .article_author-wr,
      .tags-wr {
        color: #000;
      }
      .text-category_article {
        color: #00000080;
      }
      .article_tag {
        background-color: #cdcfe5;
      }
      .body-article .article_rich-text-2,
      .body-article .article_rich-text-2 figcaption {
        color: white;
      }
      .body-article.contrast .article_rich-text-2 {
        color: #000;
      }
      .body-article.contrast .toggle-dark-icon {
        color: white;
        opacity: 50%;
      }
      .body-article .toggle-dark-icon {
        color: white;
      }
      .body-article.contrast .toggle-light-icon {
        color: white;
      }
      .body-article.contrast .nav_dd:focus-within .nav_link,
      .nav_dd:hover .nav_link {
        color: white;
      }
      .body-article.contrast .toggle-circle {
        right: 47px;
      }
      @media (min-width: 992px) {
        .body-article.contrast .nav_link,
        .body-article.contrast .nav_dd_trigger {
          color: #000;
        }
        .body-article.contrast .button-nav {
          color: white;
          background-color: black;
        }
        .body-article.contrast .nav_dd:has(.nav_dd_trigger.w--open) .nav_link,
        .body-article.contrast
          .nav_dd:has(.nav_dd_trigger.w--open)
          .nav_dd_trigger {
          color: white;
        }
        .body-article.contrast
          .nav_dd:has(.nav_dd_trigger.w--open)
          .nav_dd_arrow-wr-white {
          display: flex;
        }
        .body-article.contrast
          .nav_dd:has(.nav_dd_trigger.w--open)
          .nav_dd_arrow-wr-black {
          display: none;
        }
        .nav_wrapper.submenu-open .nav_brand_main-logo {
          display: block;
        }
        .nav_wrapper.submenu-open .nav_brand_main-black-logo {
          display: none;
        }
        .nav_wrapper.submenu-open .button-nav {
          color: black;
          background-color: white;
          transition: background-color 0.05s;
        }
        .nav_wrapper.submenu-open .nav_link,
        .nav_wrapper.submenu-open .nav_dd_trigger {
          color: white; /* Changing the color for neighboring dropdowns */
        }
        .nav_wrapper.submenu-open .nav_dd_arrow-wr-black {
          display: none;
        }
        .nav_wrapper.submenu-open .nav_dd_arrow-wr-white {
          display: block;
        }
      }
      .bottom_toc_link:hover {
        background-color: #323232;
      }
      .bottom-dd_icon-s {
        color: white;
      }
      .nav_brand_main-black-logo {
        opacity: 1;
      }
    </style>
    <style>
      .menu-button-login.login-button-js {
        color: white;
        background-color: black;
      }
      .nav_link:hover {
        color: white !important;
      }
    </style>
  </div>
  <div class="w-embed">
    <style>
      body {
        font-smoothing: antialiased;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-rendering: optimizeLegibility;
      }
    </style>
  </div>
  <header class="nav">
    <div class="nav_styles w-embed">
      <style>
        /*nav styles*/
        .nav:has(.nav_dd_trigger.w--open) .nav_blur {
          display: block;
          height: 100%;
          transition: opacity 0.4s;
          opacity: 1;
        }
        /* Focus state style for keyboard navigation for the focusable elements */
        *[tabindex]:focus-visible,
        input[type="file"]:focus-visible {
          outline: 0.125rem solid #fff;
          outline-offset: 0.125rem;
        }
        .nav_blur {
          display: block;
          opacity: 0;
          visibility: hidden;
          transition:
            opacity 0.4s,
            visibility 0.4s;
        }
        .nav:has(.nav_dd_trigger.w--open) .nav_blur {
          opacity: 1;
          visibility: visible;
        }
        .nav:has(.nav_dd_trigger.w--open) .nav_dd_bg {
          transform: scaleY(1);
        }
        .nav_burger_content .nav_link {
          padding-top: 1.5rem;
          padding-left: 0;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid #ffffff10;
          border-radius: 0px;
          justify-content: left;
        }
        .nav_burger_content .nav_dd_trigger {
          padding-top: 1.5rem;
          padding-left: 0;
          padding-bottom: 1.5rem;
          border-bottom: none;
          justify-content: space-between;
          flex-grow: 1;
        }
        .nav_burger_content .nav_dd {
          border-bottom: 1px solid #ffffff10;
          border-radius: 0px;
        }
        .nav_menu.is-burger::-webkit-scrollbar {
          width: 0px;
          height: 10px;
        }
        .nav_dd_link-group:last-child {
          border: 0px;
        }
        .dd_nav-link:hover .nav_dd_link_arrow {
          transform: translate(2px, -2px);
        }
        @media screen and (max-width: 340px) and (min-width: 240px) {
          .nav_brand {
            width: 7.45rem;
          }
        }
        @media screen and (min-width: 1281px) and (max-width: 1500px) {
          html[lang="nl"] .nav_link,
          html[lang="nl"] .dd_nav-link,
          html[lang="nl"] .nav_dd_trigger,
          html[lang="es"] .nav_link,
          html[lang="es"] .dd_nav-link,
          html[lang="es"] .nav_dd_trigger,
          html[lang="ru"] .nav_link,
          html[lang="ru"] .dd_nav-link,
          html[lang="ru"] .nav_dd_trigger,
          html[lang="el"] .nav_link,
          html[lang="el"] .dd_nav-link,
          html[lang="el"] .nav_dd_trigger,
          html[lang="hu"] .nav_link,
          html[lang="hu"] .dd_nav-link,
          html[lang="hu"] .nav_dd_trigger,
          html[lang="uk"] .nav_link,
          html[lang="uk"] .dd_nav-link,
          html[lang="uk"] .nav_dd_trigger {
            font-size: 0.75rem !important;
          }
        }
        @media screen and (min-width: 992px) and (max-width: 1280px) {
          html[lang="nl"] .nav_link,
          html[lang="nl"] .dd_nav-link,
          html[lang="nl"] .nav_dd_trigger,
          html[lang="es"] .nav_link,
          html[lang="es"] .dd_nav-link,
          html[lang="es"] .nav_dd_trigger,
          html[lang="da"] .nav_link,
          html[lang="da"] .dd_nav-link,
          html[lang="da"] .nav_dd_trigger,
          html[lang="de"] .nav_link,
          html[lang="de"] .dd_nav-link,
          html[lang="de"] .nav_dd_trigger,
          html[lang="es-LA"] .nav_link,
          html[lang="es-LA"] .dd_nav-link,
          html[lang="es-LA"] .nav_dd_trigger,
          html[lang="fr"] .nav_link,
          html[lang="fr"] .dd_nav-link,
          html[lang="fr"] .nav_dd_trigger,
          html[lang="hr"] .nav_link,
          html[lang="hr"] .dd_nav-link,
          html[lang="hr"] .nav_dd_trigger,
          html[lang="it"] .nav_link,
          html[lang="it"] .dd_nav-link,
          html[lang="it"] .nav_dd_trigger,
          html[lang="lt"] .nav_link,
          html[lang="lt"] .dd_nav-link,
          html[lang="lt"] .nav_dd_trigger,
          html[lang="no"] .nav_link,
          html[lang="no"] .dd_nav-link,
          html[lang="no"] .nav_dd_trigger,
          html[lang="pl"] .nav_link,
          html[lang="pl"] .dd_nav-link,
          html[lang="pl"] .nav_dd_trigger,
          html[lang="pt-BR"] .nav_link,
          html[lang="pt-BR"] .dd_nav-link,
          html[lang="pt-BR"] .nav_dd_trigger,
          html[lang="ro"] .nav_link,
          html[lang="ro"] .dd_nav-link,
          html[lang="ro"] .nav_dd_trigger,
          html[lang="sv"] .nav_link,
          html[lang="sv"] .dd_nav-link,
          html[lang="sv"] .nav_dd_trigger,
          html[lang="vi"] .nav_link,
          html[lang="vi"] .dd_nav-link,
          html[lang="vi"] .nav_dd_trigger,
          html[lang="th"] .nav_link,
          html[lang="th"] .dd_nav-link,
          html[lang="th"] .nav_dd_trigger,
          html[lang="bg"] .nav_link,
          html[lang="bg"] .dd_nav-link,
          html[lang="bg"] .nav_dd_trigger,
          html[lang="ja"] .nav_link,
          html[lang="ja"] .dd_nav-link,
          html[lang="ja"] .nav_dd_trigger,
          html[lang="ru"] .nav_link,
          html[lang="ru"] .dd_nav-link,
          html[lang="ru"] .nav_dd_trigger,
          html[lang="el"] .nav_link,
          html[lang="el"] .dd_nav-link,
          html[lang="el"] .nav_dd_trigger,
          html[lang="hu"] .nav_link,
          html[lang="hu"] .dd_nav-link,
          html[lang="hu"] .nav_dd_trigger,
          html[lang="uk"] .nav_link,
          html[lang="uk"] .dd_nav-link,
          html[lang="uk"] .nav_dd_trigger {
            font-size: 0.65rem !important;
          }
        }
        @media screen and (max-width: 479px) {
          .nav_burger_list {
            height: 100dvh;
            max-height: 100dvh;
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
          }
          .nav_burger_bottom {
            padding-bottom: calc(24px + env(safe-area-inset-bottom)) !important;
            flex-shrink: 0;
          }
        }
      </style>
    </div>
    <div class="nav_padding">
      <div class="nav_wrapper">
        <a data-button-ally="skip" href="#main" class="skip-link w-inline-block"
          ><div>Skip to main content</div></a
        ><a href="/" class="nav_brand w-nav-brand"
          ><img
            width="146"
            loading="lazy"
            alt="Home"
            src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e90ab9506850e8a5dd48e3_Discrod_MainLogo.svg"
            class="nav_brand_main-logo" />
          <div class="nav_brand_main-black-logo">
            <img
              width="146"
              loading="lazy"
              alt=""
              src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/67ed8194f41d7d8eade32c90_Logo.svg"
              class="nav_brand_main-black-icon"
            /><img
              width="Auto"
              loading="lazy"
              alt=""
              src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/67ece93be2524af5cf14dc1c_Logo-black-bg.svg"
              class="nav_brand_main-logo-2"
            /><img
              loading="lazy"
              src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/67d00cf7266d2c75571aebde_Example.svg"
              alt=""
              class="nav_brand_main-logo-bg"
            /></div
        ></a>
        <div class="nav_menu_wr">
          <ul role="list" class="nav_menu">
            <li>
              <a href="/download" class="nav_link"
                >Download<span class="sr-only">1 of 9</span></a
              >
            </li>
            <li>
              <a href="/nitro" class="nav_link"
                >Nitro<span class="sr-only">2 of 9</span></a
              >
            </li>
            <li>
              <div
                data-delay="0"
                data-hover="true"
                class="nav_dd is-relative w-dropdown"
              >
                <div class="nav_dd_trigger w-dropdown-toggle">
                  <div>
                    <span class="menu-title">Discover</span>
                    <span class="sr-only">3 of 9</span>
                  </div>
                  <div class="nav_dd_arrow-wr-white">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="white"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div class="nav_dd_arrow-wr-black">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="black"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <a
                    tabindex="0"
                    href="https://discord.com/servers"
                    class="nav_link_dropdown w-inline-block"
                  ></a>
                </div>
                <nav class="nav_dd_list is-safety w-dropdown-list">
                  <div class="nav_dd_content-wr isnew">
                    <div class="nav_dd_content_layout top-none _1-col">
                      <div class="nav_dd_link-group">
                        <div class="nav_dd_link_list">
                          <div class="nav_dd_link_title">Resources</div>
                          <a
                            href="https://discord.com/servers"
                            class="dd_nav-link"
                            >Server Directory<span class="sr-only"
                              >1 of 3</span
                            ></a
                          ><a
                            href="https://discord.com/trending-games"
                            class="dd_nav-link"
                            >Trending Games<span class="sr-only"
                              >2 of 3</span
                            ></a
                          ><a
                            href="https://discord.com/popular-games"
                            class="dd_nav-link"
                            >Popular Games<span class="sr-only">3 of 3</span></a
                          >
                        </div>
                      </div>
                    </div>
                    <img
                      loading="eager"
                      src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/6a1fdab6dacb93b00f5ec24d_Discord_Objects_Newspaper.webp"
                      alt=""
                      class="nav-dd-decor is_discover"
                    />
                  </div>
                </nav>
              </div>
            </li>
            <li>
              <div
                data-delay="0"
                data-hover="true"
                class="nav_dd is-relative w-dropdown"
              >
                <div class="nav_dd_trigger w-dropdown-toggle">
                  <div>
                    <span class="menu-title">Safety</span>
                    <span class="sr-only">4 of 9</span>
                  </div>
                  <div class="nav_dd_arrow-wr-white">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="white"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div class="nav_dd_arrow-wr-black">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="black"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <a
                    tabindex="0"
                    href="/safety"
                    class="nav_link_dropdown w-inline-block"
                  ></a>
                </div>
                <nav class="nav_dd_list is-safety w-dropdown-list">
                  <div class="nav_dd_content-wr isnew">
                    <div class="nav_dd_content_layout top-none _2-col is_n">
                      <div class="nav_dd_link-group is_2025 is_n">
                        <div class="nav_dd_link_list is-new">
                          <div class="nav_dd_link_title">Resources</div>
                          <a href="/safety-family-center" class="dd_nav-link"
                            >Family Center
                            <span class="sr-only">1 of 10</span></a
                          ><a href="/safety-library" class="dd_nav-link"
                            >Safety Library
                            <span class="sr-only">2 of 10</span></a
                          ><a href="/safety-news" class="dd_nav-link"
                            >Safety News <span class="sr-only">3 of 10</span></a
                          ><a
                            href="/safety-teen-charter"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Teen Charter <span class="sr-only">4 of 10</span>
                            </div></a
                          ><a
                            href="/safety-players-guide"
                            class="dd_nav-link is_new w-inline-block"
                            ><div>
                              Discord Player's Guide
                              <span class="sr-only">5 of 10</span>
                            </div></a
                          >
                        </div>
                      </div>
                      <div class="nav_dd_link-group is_hub">
                        <div class="nav_dd_link_list is-new">
                          <div class="nav_dd_link_title">Hubs</div>
                          <a
                            href="/safety-parents"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Parent Hub <span class="sr-only">6 of 10</span>
                            </div></a
                          ><a
                            href="/safety-policies"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Policy Hub <span class="sr-only">7 of 10</span>
                            </div></a
                          ><a
                            href="/safety-privacy"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Privacy Hub <span class="sr-only">8 of 10</span>
                            </div></a
                          ><a
                            href="/safety-transparency"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Transparency Hub
                              <span class="sr-only">9 of 10</span>
                            </div></a
                          ><a
                            href="/safety-wellbeing"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Wellbeing Hub
                              <span class="sr-only">10 of 10</span>
                            </div></a
                          >
                        </div>
                      </div>
                    </div>
                    <img
                      loading="eager"
                      src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4dee303240abdd278abf_Egg.webp"
                      alt=""
                      class="nav-dd-decor is-safety"
                    />
                  </div>
                </nav>
              </div>
            </li>
            <li>
              <div
                data-delay="0"
                data-hover="true"
                class="nav_dd is-relative w-dropdown"
              >
                <div class="nav_dd_trigger w-dropdown-toggle">
                  <div>
                    <span class="menu-title">Quests</span>
                    <span class="sr-only">5 of 9</span>
                  </div>
                  <div class="nav_dd_arrow-wr-white">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="white"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div class="nav_dd_arrow-wr-black">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="black"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <a
                    tabindex="0"
                    href="/ads/quests"
                    class="nav_link_dropdown w-inline-block"
                  ></a>
                </div>
                <nav class="nav_dd_list is-safety w-dropdown-list">
                  <div class="nav_dd_content-wr isnew">
                    <div class="nav_dd_content_layout top-none _1-col">
                      <div class="nav_dd_link-group">
                        <div class="nav_dd_link_list">
                          <div class="nav_dd_link_title">Resources</div>
                          <a href="/ads/quests" class="dd_nav-link"
                            >Advertising<span class="sr-only">1 of 3</span></a
                          ><a
                            href="/ads/quests-success-stories"
                            class="dd_nav-link"
                            >Success Stories<span class="sr-only"
                              >2 of 3</span
                            ></a
                          ><a href="/ads/quests-faq" class="dd_nav-link"
                            >Quests FAQ <span class="sr-only">3 of 3</span></a
                          >
                        </div>
                      </div>
                    </div>
                    <img
                      loading="eager"
                      src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4e92695af76b1f7487a3_Set%201%2015.webp"
                      alt=""
                      class="nav-dd-decor"
                    />
                  </div>
                </nav>
              </div>
            </li>
            <li>
              <div
                data-delay="0"
                data-hover="true"
                class="nav_dd is-relative w-dropdown"
              >
                <div class="nav_dd_trigger w-dropdown-toggle">
                  <div>
                    <span class="menu-title">Support</span>
                    <span class="sr-only">6 of 9</span>
                  </div>
                  <div class="nav_dd_arrow-wr-white">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="white"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div class="nav_dd_arrow-wr-black">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="black"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <a
                    tabindex="0"
                    href="https://support.discord.com/hc/"
                    class="nav_link_dropdown w-inline-block"
                  ></a>
                </div>
                <nav class="nav_dd_list is-safety w-dropdown-list">
                  <div class="nav_dd_content-wr isnew">
                    <div class="nav_dd_content_layout top-none _1-col">
                      <div class="nav_dd_link-group">
                        <div class="nav_dd_link_list">
                          <div class="nav_dd_link_title">Resources</div>
                          <a
                            href="https://support.discord.com/hc"
                            class="dd_nav-link"
                            >Help Center<span class="sr-only">1 of 3</span></a
                          ><a
                            href="https://support.discord.com/hc/requests/new?brand_id=96508&amp;ticket_form_id=34826052965399"
                            class="dd_nav-link"
                            >Feedback<span class="sr-only">2 of 3</span></a
                          ><a
                            href="https://support.discord.com/hc/en-us/requests/new"
                            class="dd_nav-link"
                            >Submit a Request<span class="sr-only"
                              >3 of 3</span
                            ></a
                          >
                        </div>
                      </div>
                    </div>
                    <img
                      loading="eager"
                      src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4b31695af76b1f713594_Discord_Nelly_Pose2_Flying%201.webp"
                      alt=""
                      class="nav-dd-decor is-support"
                    />
                  </div>
                </nav>
              </div>
            </li>
            <li>
              <div
                data-delay="0"
                data-hover="true"
                class="nav_dd is-relative w-dropdown"
              >
                <div class="nav_dd_trigger w-dropdown-toggle">
                  <div>
                    <span class="menu-title">Blog </span
                    ><span class="sr-only">7 of 9</span>
                  </div>
                  <div class="nav_dd_arrow-wr-white">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="white"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div class="nav_dd_arrow-wr-black">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="black"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <a
                    tabindex="0"
                    href="/blog"
                    class="nav_link_dropdown w-inline-block"
                  ></a>
                </div>
                <nav class="nav_dd_list is-safety w-dropdown-list">
                  <div class="nav_dd_content-wr isnew">
                    <div class="nav_dd_content_layout top-none _1-col">
                      <div class="nav_dd_link-group">
                        <div class="nav_dd_link_list">
                          <div class="nav_dd_link_title">Collections</div>
                          <a href="/blog" class="dd_nav-link"
                            >Featured<span class="sr-only">1 of 7</span></a
                          ><a href="/category/community" class="dd_nav-link"
                            >Community<span class="sr-only">2 of 7</span></a
                          ><a href="/category/company" class="dd_nav-link"
                            >Discord HQ<span class="sr-only">3 of 7</span></a
                          ><a href="/category/engineering" class="dd_nav-link"
                            >Engineering &amp; Developers<span class="sr-only"
                              >4 of 7</span
                            ></a
                          ><a
                            href="/category/how-to-discord"
                            class="dd_nav-link"
                            >How to Discord<span class="sr-only"
                              >5 of 7</span
                            ></a
                          ><a href="/category/safety" class="dd_nav-link"
                            >Policy &amp; Safety<span class="sr-only"
                              >6 of 7</span
                            ></a
                          ><a href="/category/product" class="dd_nav-link"
                            >Product &amp; Features<span class="sr-only"
                              >7 of 7</span
                            ></a
                          >
                        </div>
                      </div>
                    </div>
                    <img
                      loading="eager"
                      src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4c12dbf6be5d792aa920_Clyde%20Cube.webp"
                      alt=""
                      class="nav-dd-decor is-blog"
                    />
                  </div>
                </nav>
              </div>
            </li>
            <li>
              <div
                data-delay="0"
                data-hover="true"
                class="nav_dd is-relative w-dropdown"
              >
                <div class="nav_dd_trigger w-dropdown-toggle">
                  <div>
                    <span class="menu-title">Developers</span
                    ><span class="sr-only">8 of 9</span>
                  </div>
                  <div class="nav_dd_arrow-wr-white">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="white"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div class="nav_dd_arrow-wr-black">
                    <div class="nav_dd_arrow w-embed">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 6L8 10L4 6"
                          stroke="black"
                          stroke-opacity="0.5"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <a
                    tabindex="0"
                    href="/developers"
                    class="nav_link_dropdown w-inline-block"
                  ></a>
                </div>
                <nav class="nav_dd_list is-safety w-dropdown-list">
                  <div class="nav_dd_content-wr isnew">
                    <div class="nav_dd_content_layout top-none _2-col">
                      <div class="nav_dd_link-group">
                        <div class="nav_dd_link_list">
                          <div class="nav_dd_link_title">Learn</div>
                          <a
                            href="https://discord.com/developers"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Discord for Game Developers
                              <span class="sr-only">1 of 10</span>
                            </div></a
                          ><a
                            href="https://discord.com/developers/social-sdk"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Integration <span class="sr-only">2 of 10</span>
                            </div></a
                          ><a
                            href="https://discord.com/developers/social-commerce"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Social Commerce
                              <span class="sr-only">3 of 10</span>
                            </div></a
                          ><a
                            href="https://discord.com/developers/build"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Apps &amp;&nbsp;Activities
                              <span class="sr-only">4 of 10</span>
                            </div></a
                          ><a
                            href="https://discord.com/developers/developer-newsletter"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Developer Newsletter<span class="sr-only">
                                5 of 10
                              </span>
                            </div></a
                          ><a
                            href="https://discord.com/developers/success-stories"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Developer Case Studies
                              <span class="sr-only">6 of 10</span>
                            </div></a
                          >
                        </div>
                        <div class="nav_dd_link_line is-n"></div>
                        <div class="nav_dd_link_list">
                          <div class="nav_dd_link_title">Build</div>
                          <a
                            href="https://discord.com/community"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Official Game Communities
                              <span class="sr-only">7 of 10</span>
                            </div>
                            <div class="nav_dd_link_arrow w-embed">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M5 4H12M12 4V11M12 4L4 12"
                                  stroke="white"
                                  stroke-opacity="0.5"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                ></path>
                              </svg></div></a
                          ><a
                            href="https://discord.com/developers/home"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Developer Portal
                              <span class="sr-only">8 of 10</span>
                            </div>
                            <div class="nav_dd_link_arrow w-embed">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M5 4H12M12 4V11M12 4L4 12"
                                  stroke="white"
                                  stroke-opacity="0.5"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                ></path>
                              </svg></div></a
                          ><a
                            href="https://discord.com/developers/docs/intro"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Documentation <span class="sr-only">9 of 10</span>
                            </div>
                            <div class="nav_dd_link_arrow w-embed">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M5 4H12M12 4V11M12 4L4 12"
                                  stroke="white"
                                  stroke-opacity="0.5"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                ></path>
                              </svg></div></a
                          ><a
                            href="https://support-dev.discord.com/hc/en-us"
                            class="dd_nav-link w-inline-block"
                            ><div>
                              Developer Help Center
                              <span class="sr-only">10 of 10</span>
                            </div>
                            <div class="nav_dd_link_arrow w-embed">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M5 4H12M12 4V11M12 4L4 12"
                                  stroke="white"
                                  stroke-opacity="0.5"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                ></path>
                              </svg></div
                          ></a>
                        </div>
                      </div>
                    </div>
                    <img
                      loading="eager"
                      src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4aae3ee9f2e87506de82_Clyde%20(1).webp"
                      alt=""
                      class="nav-dd-decor is-build"
                    />
                  </div>
                </nav>
              </div>
            </li>
            <li>
              <a href="/careers" class="nav_link is_careers"
                >Careers<span class="sr-only">9 of 9</span></a
              >
            </li>
          </ul>
        </div>
        <div class="nav_buttons-wr_new">
          <a
            id="login"
            data-track="login"
            data-track-nav="login"
            href="https://discord.com/app"
            class="button-nav login-button-js new w-button"
            >Log In</a
          ><a
            data-track-nav="login"
            data-track="login"
            href="https://discord.com/app"
            class="menu-button-login login-button-js abc"
            >Log in</a
          >
        </div>
        <div
          id="w-node-_67393616-e5e7-814a-4677-1dbdb5d2d583-b5d2d520"
          class="nav_burger_button"
        >
          <button
            data-w-id="b93b50af-9631-6ca8-6e01-55118fad5ab8"
            aria-label="Menu"
            tabindex="0"
            role="button"
            class="nav_burger_trigger"
          >
            <div class="close_icon w-embed">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M4 6C4 5.44772 4.44772 5 5 5H19C19.5523 5 20 5.44772 20 6C20 6.55228 19.5523 7 19 7H5C4.44772 7 4 6.55228 4 6ZM4 12C4 11.4477 4.44772 11 5 11H19C19.5523 11 20 11.4477 20 12C20 12.5523 19.5523 13 19 13H5C4.44772 13 4 12.5523 4 12ZM5 17C4.44772 17 4 17.4477 4 18C4 18.5523 4.44772 19 5 19H12C12.5523 19 13 18.5523 13 18C13 17.4477 12.5523 17 12 17H5Z"
                  fill="white"
                ></path>
              </svg>
            </div></button
          ><a
            aria-label="Menu"
            tabindex="0"
            role="button"
            data-w-id="67393616-e5e7-814a-4677-1dbdb5d2d584"
            href="#"
            class="nav_burger_trigger is_hide w-inline-block"
          ></a>
          <div
            data-w-id="67393616-e5e7-814a-4677-1dbdb5d2d586"
            class="nav_burger_trigger-black"
          >
            <div class="close_icon w-embed">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M4 6C4 5.44772 4.44772 5 5 5H19C19.5523 5 20 5.44772 20 6C20 6.55228 19.5523 7 19 7H5C4.44772 7 4 6.55228 4 6ZM4 12C4 11.4477 4.44772 11 5 11H19C19.5523 11 20 11.4477 20 12C20 12.5523 19.5523 13 19 13H5C4.44772 13 4 12.5523 4 12ZM5 17C4.44772 17 4 17.4477 4 18C4 18.5523 4.44772 19 5 19H12C12.5523 19 13 18.5523 13 18C13 17.4477 12.5523 17 12 17H5Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
          </div>
          <div class="nav_burger_list">
            <div class="nav_burger_content">
              <div class="nav_burger_top">
                <a
                  href="https://discord.com/"
                  class="nav_brand is-burger w-nav-brand"
                  ><img
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e278299a53f5bf88615e90_Symbol.svg"
                    alt=""
                    class="nav-brand_logo-burger" /></a
                ><a
                  href="#"
                  title="Close menu"
                  data-w-id="67393616-e5e7-814a-4677-1dbdb5d2d58d"
                  class="nav_burger_close w-nav-brand"
                  ><div class="close_icon w-embed">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M18 6L6 18M6 6L18 18"
                        stroke="white"
                        stroke-width="2"
                        stroke-linecap="round"
                      ></path>
                    </svg></div
                ></a>
              </div>
              <ul role="list" class="nav_menu is-burger">
                <li>
                  <a href="https://discord.com/download" class="nav_link"
                    >Download</a
                  >
                </li>
                <li>
                  <a href="https://discord.com/nitro" class="nav_link">Nitro</a>
                </li>
                <li>
                  <div
                    data-delay="0"
                    data-hover="false"
                    class="nav_dd w-dropdown"
                  >
                    <div class="nav_dd_trigger w-dropdown-toggle">
                      <div>Discover</div>
                      <div class="nav_dd_arrow w-embed">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 6L8 10L4 6"
                            stroke="white"
                            stroke-opacity="0.5"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </div>
                    <nav class="nav_dd_list is-burger w-dropdown-list">
                      <div class="nav_dd_content-wr">
                        <div class="nav_dd_separator"></div>
                        <div class="nav_dd_content_layout">
                          <div class="nav_dd_link-group">
                            <a
                              href="https://discord.com/servers"
                              class="nav_dd_link-group_title is-new"
                              >Discover</a
                            >
                            <div class="nav_dd_link_list">
                              <div class="nav_dd_link_title is-new">
                                Resources
                              </div>
                              <a
                                href="https://discord.com/servers"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Server Directory</div></a
                              ><a
                                href="https://discord.com/trending-games"
                                class="dd_nav-link is-new"
                                >Trending Games</a
                              ><a
                                href="https://discord.com/popular-games"
                                class="dd_nav-link is-new"
                                >Popular Games</a
                              >
                            </div>
                          </div>
                        </div>
                        <div class="nav_dd_list_bg"></div>
                      </div>
                    </nav>
                  </div>
                </li>
                <li>
                  <div
                    data-delay="0"
                    data-hover="false"
                    class="nav_dd w-dropdown"
                  >
                    <div class="nav_dd_trigger w-dropdown-toggle">
                      <div>Safety</div>
                      <div class="nav_dd_arrow w-embed">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 6L8 10L4 6"
                            stroke="white"
                            stroke-opacity="0.5"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </div>
                    <nav class="nav_dd_list is-burger w-dropdown-list">
                      <div class="nav_dd_content-wr">
                        <div class="nav_dd_separator"></div>
                        <div class="nav_dd_content_layout">
                          <div class="nav_dd_link-group">
                            <a
                              href="/safety"
                              class="nav_dd_link-group_title is-new"
                              >Safety</a
                            >
                            <div class="nav_dd_link_list">
                              <div class="nav_dd_link_title is-new">
                                Resources
                              </div>
                              <a
                                href="/safety-family-center"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Family Center</div></a
                              ><a
                                href="/safety-library"
                                class="dd_nav-link is-new"
                                >Safety Library</a
                              ><a href="/safety-news" class="dd_nav-link is-new"
                                >Safety News</a
                              ><a
                                href="/safety-teen-charter"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Teen Charter</div></a
                              ><a
                                href="/safety-players-guide"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Discord Player's Guide</div></a
                              >
                            </div>
                          </div>
                          <div class="nav_dd_link-group">
                            <div class="nav_dd_link_list">
                              <div class="nav_dd_link_title is-new">Hubs</div>
                              <a
                                href="/safety-parents"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Parent Hub</div></a
                              ><a
                                href="/safety-policies"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Policy Hub</div></a
                              ><a
                                href="/safety-privacy"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Privacy Hub</div></a
                              ><a
                                href="/safety-transparency"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Transparency Hub</div></a
                              ><a
                                href="/safety-wellbeing"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Wellbeing Hub</div></a
                              >
                            </div>
                          </div>
                        </div>
                        <div class="nav_dd_list_bg"></div>
                      </div>
                    </nav>
                  </div>
                </li>
                <li>
                  <div
                    data-delay="0"
                    data-hover="false"
                    class="nav_dd w-dropdown"
                  >
                    <div class="nav_dd_trigger w-dropdown-toggle">
                      <div>Quests</div>
                      <div class="nav_dd_arrow w-embed">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 6L8 10L4 6"
                            stroke="white"
                            stroke-opacity="0.5"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </div>
                    <nav class="nav_dd_list is-burger w-dropdown-list">
                      <div class="nav_dd_content-wr">
                        <div class="nav_dd_separator"></div>
                        <div class="nav_dd_content_layout">
                          <div class="nav_dd_link-group">
                            <a
                              href="https://discord.com/ads/quests"
                              class="nav_dd_link-group_title is-new"
                              >Quests</a
                            >
                            <div class="nav_dd_link_list">
                              <div class="nav_dd_link_title is-new">
                                Resources
                              </div>
                              <a
                                href="https://discord.com/ads/quests"
                                class="dd_nav-link is-new"
                                >Advertising</a
                              ><a
                                href="https://discord.com/ads/quests-success-stories"
                                class="dd_nav-link is-new"
                                >Success Stories</a
                              ><a
                                href="https://discord.com/ads/quests-faq"
                                class="dd_nav-link is-new"
                                >Quests FAQ</a
                              >
                            </div>
                          </div>
                        </div>
                        <div class="nav_dd_list_bg"></div>
                      </div>
                    </nav>
                  </div>
                </li>
                <li>
                  <div
                    data-delay="0"
                    data-hover="false"
                    class="nav_dd w-dropdown"
                  >
                    <div class="nav_dd_trigger w-dropdown-toggle">
                      <div>Support</div>
                      <div class="nav_dd_arrow w-embed">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 6L8 10L4 6"
                            stroke="white"
                            stroke-opacity="0.5"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </div>
                    <nav class="nav_dd_list is-burger w-dropdown-list">
                      <div class="nav_dd_content-wr">
                        <div class="nav_dd_separator"></div>
                        <div class="nav_dd_content_layout">
                          <div class="nav_dd_link-group">
                            <a
                              href="https://support.discord.com/hc"
                              class="nav_dd_link-group_title is-new"
                              >Support</a
                            >
                            <div class="nav_dd_link_list">
                              <div class="nav_dd_link_title is-new">
                                Resources
                              </div>
                              <a
                                href="https://support.discord.com/hc"
                                class="dd_nav-link is-new"
                                >Help Center</a
                              ><a
                                href="https://support.discord.com/hc/requests/new?brand_id=96508&amp;ticket_form_id=34826052965399"
                                class="dd_nav-link is-new"
                                >Feedback</a
                              ><a
                                href="https://support.discord.com/hc/en-us/requests/new"
                                class="dd_nav-link is-new"
                                >Submit a Request</a
                              >
                            </div>
                          </div>
                        </div>
                      </div>
                    </nav>
                  </div>
                </li>
                <li>
                  <div
                    data-delay="0"
                    data-hover="false"
                    class="nav_dd w-dropdown"
                  >
                    <div class="nav_dd_trigger w-dropdown-toggle">
                      <div>Blog</div>
                      <div class="nav_dd_arrow w-embed">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 6L8 10L4 6"
                            stroke="white"
                            stroke-opacity="0.5"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </div>
                    <nav class="nav_dd_list is-burger w-dropdown-list">
                      <div class="nav_dd_content-wr">
                        <div class="nav_dd_separator"></div>
                        <div class="nav_dd_content_layout">
                          <div class="nav_dd_link-group">
                            <a
                              href="https://discord.com/blog"
                              class="nav_dd_link-group_title is-new"
                              >Blog</a
                            >
                            <div class="nav_dd_link_list">
                              <div class="nav_dd_link_title is-new">
                                Collections
                              </div>
                              <a
                                href="https://discord.com/blog"
                                class="dd_nav-link is-new"
                                >Featured</a
                              ><a
                                href="https://discord.com/category/community"
                                class="dd_nav-link is-new"
                                >Community</a
                              ><a
                                href="https://discord.com/category/company"
                                class="dd_nav-link is-new"
                                >Discord HQ</a
                              ><a
                                href="https://discord.com/category/engineering"
                                class="dd_nav-link is-new"
                                >Engineering &amp; Developers</a
                              ><a
                                href="https://discord.com/category/how-to-discord"
                                class="dd_nav-link is-new"
                                >How to Discord</a
                              ><a
                                href="https://discord.com/category/safety"
                                class="dd_nav-link is-new"
                                >Policy &amp; Safety</a
                              ><a
                                href="https://discord.com/category/product"
                                class="dd_nav-link"
                                >Product &amp; Features</a
                              >
                            </div>
                          </div>
                        </div>
                        <div class="nav_dd_list_bg"></div>
                      </div>
                    </nav>
                  </div>
                </li>
                <li>
                  <div
                    data-delay="0"
                    data-hover="false"
                    class="nav_dd w-dropdown"
                  >
                    <div class="nav_dd_trigger w-dropdown-toggle">
                      <div>Developers</div>
                      <div class="nav_dd_arrow w-embed">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 6L8 10L4 6"
                            stroke="white"
                            stroke-opacity="0.5"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </div>
                    <nav class="nav_dd_list is-burger w-dropdown-list">
                      <div class="nav_dd_content-wr">
                        <div class="nav_dd_separator"></div>
                        <div class="nav_dd_content_layout">
                          <div class="nav_dd_link-group">
                            <a
                              href="https://discord.com/developers"
                              class="nav_dd_link-group_title is-new"
                              >Developers</a
                            >
                            <div class="nav_dd_link_list">
                              <div class="nav_dd_link_title is-new">Learn</div>
                              <a
                                href="https://discord.com/developers"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Discord for Game Developers</div></a
                              ><a
                                href="https://discord.com/developers/social-sdk"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Integration</div></a
                              ><a
                                href="https://discord.com/developers/social-commerce"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Social Commerce</div></a
                              ><a
                                href="https://discord.com/developers/build"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Apps and Activities</div></a
                              ><a
                                href="https://discord.com/developers/developer-newsletter"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Developer Newsletter</div></a
                              ><a
                                href="https://discord.com/developers/success-stories"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Developer Case Studies</div></a
                              >
                            </div>
                            <div class="nav_dd_link_line"></div>
                            <div class="nav_dd_link_list">
                              <div class="nav_dd_link_title is-new">
                                Documentation
                              </div>
                              <a
                                href="https://discord.com/community"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Official Game Communities</div>
                                <div class="nav_dd_link_arrow w-embed">
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M5 4H12M12 4V11M12 4L4 12"
                                      stroke="white"
                                      stroke-opacity="0.5"
                                      stroke-width="2"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    ></path>
                                  </svg></div></a
                              ><a
                                href="https://discord.com/developers/home"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Developer Portal</div>
                                <div class="nav_dd_link_arrow w-embed">
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M5 4H12M12 4V11M12 4L4 12"
                                      stroke="white"
                                      stroke-opacity="0.5"
                                      stroke-width="2"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    ></path>
                                  </svg></div></a
                              ><a
                                href="https://discord.com/developers/docs/intro"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Documentation</div>
                                <div class="nav_dd_link_arrow w-embed">
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M5 4H12M12 4V11M12 4L4 12"
                                      stroke="white"
                                      stroke-opacity="0.5"
                                      stroke-width="2"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    ></path>
                                  </svg></div></a
                              ><a
                                href="https://support-dev.discord.com/hc/en-us"
                                class="dd_nav-link is-new w-inline-block"
                                ><div>Developer Help Center</div>
                                <div class="nav_dd_link_arrow w-embed">
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M5 4H12M12 4V11M12 4L4 12"
                                      stroke="white"
                                      stroke-opacity="0.5"
                                      stroke-width="2"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    ></path>
                                  </svg></div
                              ></a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </nav>
                  </div>
                </li>
                <li>
                  <a href="https://discord.com/careers" class="nav_link"
                    >Careers</a
                  >
                </li>
              </ul>
              <div class="nav-sider"></div>
              <div class="nav_burger_bottom">
                <a
                  href="https://discord.com/app"
                  data-track-nav="login"
                  data-track="login"
                  class="button-nav is-burger is-ghost login-button-js w-nav-brand"
                  ><div>Log In</div></a
                ><a
                  href="#"
                  data-track-download="Download Page"
                  class="button-nav is-burger download-button w-nav-brand"
                  ><div class="embed-center w-embed">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M9 1C9 0.447715 8.55228 0 8 0C7.44772 0 7 0.447715 7 1V7.58579L4.70711 5.29289C4.31658 4.90237 3.68342 4.90237 3.29289 5.29289C2.90237 5.68342 2.90237 6.31658 3.29289 6.70711L7.29289 10.7071C7.68342 11.0976 8.31658 11.0976 8.70711 10.7071L12.7071 6.70711C13.0976 6.31658 13.0976 5.68342 12.7071 5.29289C12.3166 4.90237 11.6834 4.90237 11.2929 5.29289L9 7.58579V1ZM2 12C2 11.4477 1.55228 11 1 11C0.447715 11 0 11.4477 0 12V13C0 14.6569 1.34315 16 3 16H13C14.6569 16 16 14.6569 16 13V12C16 11.4477 15.5523 11 15 11C14.4477 11 14 11.4477 14 12V13C14 13.5523 13.5523 14 13 14H3C2.44772 14 2 13.5523 2 13V12Z"
                        fill="black"
                      ></path>
                    </svg>
                  </div>
                  <div>App Store</div></a
                >
                <div class="nav_burger_bottom_grad"></div>
              </div>
            </div>
          </div>
          <div class="nav_burger_bottom_grad"></div>
        </div>
      </div>
    </div>
    <div class="nav_blur"></div>
  </header>
  <main id="main" class="section-rich">
    <div class="padding-menu"></div>
    <div class="container780 left-vert">
      <a href="/archive" class="archived-link is_new w-inline-block"
        ><div class="new-link-small">Archived Versions</div></a
      >
    </div>
    <div class="container780 left-vert">
      <div class="hi-wr">
        <h1 class="new-h1 is_new">Discord's Terms of Service</h1>
      </div>
      <div class="rich-terms_new w-richtext">
        <h4>Effective: December 15, 2026&nbsp;</h4>
        <h4>Last Updated: November 23, 2026</h4>
      </div>
      <a href="#1" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">1.</div>
        <div>Who we are</div></a
      ><a href="#2" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">2.</div>
        <div>
          Age requirements and responsibility of parents and legal guardians
        </div></a
      ><a href="#3" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">3.</div>
        <div>What you can expect from us</div></a
      ><a
        href="#3"
        class="link-terms _30px is_new w-inline-block w-condition-invisible"
        ><div class="menu-numbers bl">•</div>
        <div class="w-dyn-bind-empty"></div></a
      ><a
        href="#3"
        class="link-terms _30px is_new w-inline-block w-condition-invisible"
        ><div class="menu-numbers bl">•</div>
        <div class="w-dyn-bind-empty"></div></a
      ><a
        href="#3"
        class="link-terms _30px is_new w-inline-block w-condition-invisible"
        ><div class="menu-numbers bl">•</div>
        <div class="w-dyn-bind-empty"></div></a
      ><a href="#4" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">4.</div>
        <div>Your Discord account</div></a
      ><a href="#5" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">5.</div>
        <div>Content in Discord’s services</div></a
      ><a href="#5" class="link-terms _30px w-inline-block"
        ><div class="menu-numbers bl">•</div>
        <div>Your content</div></a
      ><a href="#5" class="link-terms _30px w-inline-block"
        ><div class="menu-numbers bl">•</div>
        <div>Discord's content</div></a
      ><a href="#5" class="link-terms _30px w-inline-block"
        ><div class="menu-numbers bl">•</div>
        <div>Other content</div></a
      ><a href="#6" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">6.</div>
        <div>Software in Discord’s services</div></a
      ><a href="#7" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">7.</div>
        <div>Copyright</div></a
      ><a href="#8" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">8.</div>
        <div>Discord’s paid services</div></a
      ><a href="#9" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">9.</div>
        <div>Restrictions on your use of Discord’s services</div></a
      ><a href="#10" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">10.</div>
        <div>Term &amp; Termination</div></a
      ><a href="#11" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">11.</div>
        <div>Appeals</div></a
      ><a href="#12" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">12.</div>
        <div>Indemnity</div></a
      ><a href="#13" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">13.</div>
        <div>Services “AS IS”</div></a
      ><a href="#14" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">14.</div>
        <div>Data Charges</div></a
      ><a href="#15" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">15.</div>
        <div>Limitation of liability</div></a
      ><a href="#16" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">16.</div>
        <div>Settling disputes between you and Discord</div></a
      ><a href="#17" class="link-terms is_new w-inline-block"
        ><div class="menu-numbers">17.</div>
        <div>More important stuff</div></a
      >
      <div class="rich-guidlines-negative_new w-richtext">
        <p>
          <br />Welcome! Discord enables you to build meaningful connections
          around the joy of playing games through voice, video and text
          features. We’re happy you’re here.
        </p>
        <p>
          These terms set forth our legal obligations to each other. They apply
          to your use of our services.
        </p>
        <p>
          ‍<strong>IMPORTANT NOTE: The section titled “</strong
          ><a href="https://discord.com/terms#16"
            ><strong>Settling Disputes Between You and Discord</strong></a
          ><strong
            >” contains an arbitration clause and class-action waiver that
            applies to all U.S. or Canada-based Discord users. Please read this
            section carefully as it may significantly affect your legal rights,
            including your right to file a lawsuit in court.</strong
          >‍
        </p>
        <p>
          When we say “Discord,” “we,” “us,” and “our” in these terms, we mean
          Discord Inc., its subsidiaries, and its related companies.
        </p>
        <p>
          When we say “services” in these terms, we mean Discord’s services,
          apps, websites, and other products.
        </p>
        <p>
          When we say “you” or “your,” we mean you. If you’re accessing our
          services on behalf of a legal entity (like your employer), you agree
          that you have the authority to bind that entity to these terms, and
          “you” and “your” will refer to that entity.
        </p>
        <p>
          We also have a
          <a href="https://discord.com/privacy">Privacy Policy</a>,
          <a href="https://discord.com/guidelines">Community Guidelines</a>, and
          other policies (as
          <a href="https://support.discord.com/hc/articles/4420312247575"
            >listed here</a
          >
          or as otherwise made available to you) that apply to your use of our
          services and are incorporated into these terms. You should read these
          policies—we’ve worked hard to make them simple and clear, and they
          contain important information about your use of our services. If you
          use our APIs, SDKs, or other developer services or software, Discord’s
          <a href="https://discord.com/developers/docs/legal"
            >Developer Terms of Service</a
          >
          and
          <a href="https://discord.com/developers/docs/policy"
            >Developer Policy</a
          >
          apply to that use. Discord’s
          <a href="https://discord.com/terms/paid-services-terms"
            >Paid Services Terms</a
          >
          apply to any purchase you make through Discord, and Discord’s
          <a
            href="https://support.discord.com/hc/en-us/articles/5330075836311-Monetization-Terms"
            >Monetization Terms</a
          >
          apply to any sales you make through Discord. By using Discord’s
          services, you agree to these terms.
        </p>
        <p>
          Together, these rules make Discord possible, and they matter to us. If
          you believe others aren’t following them, please let us know
          <a
            href="https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord"
            >by reporting it to us</a
          >.
        </p>
      </div>
      <div id="1" class="rich-guidlines-negative_new w-richtext">
        <h2>Who we are</h2>
        <p>
          We’re Discord! Discord Inc. is located at 444 De Haro Street #200, San
          Francisco, CA 94107, USA. Discord Netherlands B.V. is located at
          Schiphol Boulevard 195, 1118 BG Schiphol, Netherlands.
        </p>
      </div>
      <div id="2" class="rich-guidlines-negative_new w-richtext">
        <h2>
          Age requirements and responsibility of parents and legal guardians
        </h2>
        <p>
          By accessing our services, you confirm that you’re at least 13 years
          old and meet the minimum age required by the laws in your country. Our
          services are not designed for nor directed towards users under the age
          of 13. We may take additional steps, including the use of third-party
          services, to determine whether you are old enough to create a Discord
          account or access certain features or spaces. By creating a Discord
          account or using our services, you accept and agree to be bound by
          these terms and represent that you have either reached the age of
          "majority" where you live or your parent or legal guardian agrees to
          be bound by these terms on your behalf. If you do not know whether you
          have reached the age of majority where you live, or do not understand
          this section, please ask your parent or legal guardian for help and
          ask them to read these terms with you. If you’re a parent or legal
          guardian, you and your minor child accept and agree to be bound by
          these terms and are responsible for all use of the Discord services,
          including your child’s activity on the services and purchases made by
          them, whether the child's account is now open or created later.
        </p>
      </div>
      <div id="3" class="rich-guidlines-negative_new w-richtext">
        <h2>What you can expect from us</h2>
        <p>
          Discord provides services that help you connect with other Discord
          users and communities. Discord users communicate via “servers,” which
          are digital spaces made up of different types of channels. Text
          channels allow users to interact via text-based messages, as well as
          images, GIFs, emoji, and other uploadable media. Voice channels allow
          users to communicate by voice and/or streaming video. Users can also
          communicate one-to-one using direct messages, or communicate with a
          limited number of users via group direct messages. We’re always
          evolving our services, and we may create other types of spaces in the
          future!
        </p>
        <p>
          Users create servers, and users choose which servers to join and who
          their “friends” are. All users must follow our
          <a href="http://discord.com/guidelines">Community Guidelines</a> and
          other policies, but in servers, server admins control the server
          permissions and additional rules, including establishing membership
          requirements and creating custom roles and what those roles can do
          within the server. Server admins decide what features their servers
          have and control the visibility of their servers, including the
          content within subject to certain user controls.&nbsp; This means that
          server admins can choose to enable community growth and safety
          features, add bots or other apps, have their servers appear on Server
          Discovery, have certain content from the server appear off of Discord
          (such as in search engine results), and publish their server invite
          links on public websites. These permissions, like the size of a
          server, may change over time.&nbsp;&nbsp;
        </p>
        <p>
          Discord is designed to make communicating with the people you want to
          speak to as easy as possible. Posts appear in text channels in the
          order in which they’re made. Voice and video communication happens in
          real time. We may build features that help you create content,
          communicate with others, customize your spaces, discover or access
          content or third-party services, or join conversations more easily, or
          may highlight content and activity available to you on Discord that
          might be of interest. This may include the ability for you, or other
          users, to connect a Discord account and communicate on and off Discord
          through third-party services (like
          <a
            href="https://support.discord.com/hc/en-us/articles/27893392334359-In-game-Features-Powered-by-Discord-FAQ"
            >in-game features</a
          >). Our services may also include certain features and content that
          are provided or sponsored by others or that you can purchase from us
          or others (additional
          <a href="https://discord.com/terms/paid-services-terms">terms</a> may
          apply). Learn more below about the
          <a href="https://discord.com/terms#5">content</a> and
          <a href="https://discord.com/terms#6">software</a> that may be in our
          services.
        </p>
        <p>
          Discord is designed to integrate with your device to make it easy to
          share what you’re up to. When Discord is running, we may identify
          active games and other applications on your device to allow you to
          quickly call a friend while in a game, stream what you’re doing on
          your device, share your status (including what game you're playing or
          what song you’re listening to if you link a music account), and more.
          Sharing gameplay and other activity status is fundamental to the
          Discord experience. You can change your Settings at any time, and
          you’re in control of whether or not you connect other accounts to
          Discord.
        </p>
        <p>
          Discord’s services may be personalized to each user based on a variety
          of factors, including their activity, preferences they identified in
          their Settings, and servers they belong to, so that you can see
          content and communities that may be of interest to you (such as
          features or activity on Discord, promotions from us, and sponsored
          content on behalf of third parties). You can control whether and to
          what extent Discord personalizes your experience in your
          Settings.&nbsp;
        </p>
        <p>
          Discord is designed for real-time communication with friends.
          Sometimes we may use automated systems to rank or show you things like
          notifications or sponsored content; how we do that and your options to
          modify or turn it off are described in our Privacy Policy and Help
          Center.
        </p>
        <p>
          Discord also takes user safety seriously. We provide features and
          services that are designed to help keep users safe.&nbsp; Certain
          features and settings may have different defaults depending on your
          age or where you live, and some may not be optional at all. We also
          provide tools and resources like
          <a href="https://discord.com/safety-family-center">Family Center</a>
          and our
          <a href="https://discord.com/safety-parents">Guardian’s Guide</a> to
          help parents and guardians better understand how Discord works, how
          their teens may use Discord, and how they can develop collaborative
          approaches to build positive online behaviors. We also provide
          features to help make Discord more accessible
          <a href="https://discord.com/accessibility">as described here</a>.
        </p>
        <p>
          We’re actively developing new features and products to improve
          Discord. As part of these efforts, we may add or remove features,
          start offering new services, or stop offering some services entirely
          (or just in some places or for some users) if they no longer make
          sense from a business perspective or create risk for Discord, our
          users, or other third parties. While we try to avoid disruptions, we
          cannot guarantee that there will not be an outage or change to the
          services, and your content may not be retrievable due to such outages
          or changes. We are not liable for any such outages or service changes.
        </p>
      </div>
      <div id="4" class="rich-guidlines-negative_new w-richtext">
        <h2>Your Discord account</h2>
        <p>
          To access the services on an ongoing basis, you will need to create a
          Discord account. You can provide a username and password, and a way of
          contacting you (such as an email address and/or phone number). You’ll
          also need to provide your birthday. In some cases, you may be required
          to verify your account or provide additional information.
        </p>
        <p>
          You are responsible for the security of your account, and you agree to
          <a
            href="https://support.discord.com/hc/en-us/requests/new?ticket_form_id=360000029212"
            >notify us</a
          >
          immediately if you believe your account has been compromised. If you
          use a password, it must be strong, and we (strongly) recommend that
          you use that password only for your Discord account and that you
          enable two-factor authentication.
        </p>
        <p>
          You must always provide accurate information to Discord and maintain
          the accuracy of the information associated with your account. We may
          assume that any communications we’ve received from your account or the
          associated contact information have been made by you, and that any
          purchases made using your account were made by you.
        </p>
        <p>
          If you get locked out of your account, you may be able to recover
          access through password recovery via the email or phone number
          associated with your account or multi-factor authentication
          methods.&nbsp; If your account is compromised or you do not have
          access to the email account or phone number associated with your
          account, we may not be able to restore your access to your account or
          the servers you’ve created.
        </p>
        <p>
          You agree not to license, sell, lend, or transfer your account,
          Discord username, vanity URL, or other unique identifier without our
          prior written approval. We also reserve the right to delete, change,
          or reclaim your username, URL, or other identifier.
        </p>
      </div>
      <div id="5" class="rich-guidlines-negative_new w-richtext">
        <h2>Content in Discord’s services</h2>
        <h4><strong>Your content</strong></h4>
        <p>
          When we say “your content” in these terms, we mean all the things you
          add (upload, post, share, stream, etc.) to our services. This includes
          text, links, GIFs, emoji, photos, videos, documents, or other media.
          If we come up with another way for you to add content to the services,
          it includes that too.
        </p>
        <p>
          You don’t have any obligation to add content to the services. If you
          choose to add content to the services, you are responsible for
          ensuring that you have the right to do so, that you have the right to
          grant the licenses in this section of these terms, and that your
          content is lawful. We take no responsibility for any of your content,
          and we are not responsible for others’ use of your content.
        </p>
        <p>
          Our services allow users to add content in a number of different ways,
          including via direct messages, group direct messages, and in small and
          large servers. Some of these servers may be larger spaces, and if you
          share content within them, that content may be more likely to be
          accessed by a lot of people. For example, some servers are available
          on Server Discovery and do not require an invite link to join. Server
          owners may also publish their server invite link on public websites or
          enable certain server content to appear off of Discord. Anyone can
          access this content. You should be aware that these permissions are
          set by server admins, and they may change over time. Please understand
          where you are posting on Discord, familiarize yourself with the
          relevant server permissions when joining and posting in a certain
          space, and choose the right space, features, and settings for you and
          your content.
        </p>
        <p>
          Your content is yours, but you give us a license (which is a form of
          permission) to it when you use Discord. Your content may be protected
          by certain intellectual property rights. We don’t own those. But by
          using our services, you grant us a license to use, reproduce,
          distribute, create derivative works of, display, and perform your
          content. The rights you grant in this license are for the limited
          purpose of providing, developing, and improving our services as
          permitted by applicable laws. This license is worldwide, non-exclusive
          (which means you can still license your content to others),
          royalty-free (which means there are no fees for this license),
          sublicensable, and transferable. Learn more about how we use your
          content in our
          <a href="https://discord.com/privacy">Privacy Policy</a>.
        </p>
        <p>
          We reserve the right to block, remove, and/or permanently delete your
          content for any reason, including if we determine it is in breach of
          these terms, our
          <a href="https://discord.com/guidelines">Community Guidelines</a>, our
          other policies, or any applicable law or regulation, or if it creates
          risk for Discord or negatively impacts the experience or interests of
          other Discord users. We may do so in our discretion, and we make no
          promises or guarantees to you or others that we will or will not
          block, remove and/or permanently delete content from the services, or
          suspend or terminate any accounts. You agree that we may disclose your
          content to third parties outside of the services when we believe we’re
          required to do so by law or regulation or that doing so is necessary
          to prevent harm to a person or to protect Discord’s rights and
          property.
        </p>
        <p>
          We
          <a
            href="https://support.discord.com/hc/en-us/requests/new?ticket_form_id=360000029212"
            >welcome feedback</a
          >
          on our services. By sending us feedback, you grant us a non-exclusive,
          perpetual, irrevocable, transferable license to use the feedback and
          ideas generated from the feedback without any restrictions,
          attribution, or compensation to you.
        </p>
        <h4><strong>Discord’s content</strong></h4>
        <p>
          Our services include some content that belongs to us, such as the
          design of our apps and websites, our art and images, and content
          written by us. You may use our software as outlined in these terms.
          You may only use our trademarks (or other brand indicia) and
          copyrights as permitted in our
          <a href="https://discord.com/branding">Brand Guidelines</a> or with
          our prior written permission. We retain all intellectual property
          rights in our content.
        </p>
        <h4><strong>Other content</strong></h4>
        <p>
          <em>Other people’s content.</em> Our services might also provide you
          with access to other people’s content. You may not use this content
          without that person’s consent, or as allowed by law. Other people’s
          content is theirs and doesn’t necessarily reflect Discord’s own views.
          Discord doesn’t endorse or verify the accuracy or reliability of
          content shared by Discord users. We work hard to try to make Discord a
          safe, positive, and inclusive place, but cannot always prevent you
          from encountering content that you may find objectionable or
          offensive. You agree we will not be liable for any harm caused by that
          content. You may
          <a
            href="https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord"
            >report content</a
          >
          that you think violates any of our policies. We have the right, but
          not the obligation, to review such reports and block or remove content
          at our discretion.
        </p>
        <p>
          <em>Third-party features and content.</em> Our services may also
          contain links to or allow you to access third-party websites,
          features, apps, or other content. This may include sponsored content
          (like Quests or other sponsored formats). We are not responsible for
          the content or services available from these third parties.
        </p>
      </div>
      <div id="6" class="rich-guidlines-negative_new w-richtext">
        <h2>Software in Discord’s services</h2>
        <p>
          <em>License to our software.</em> Some of our services allow you to
          download client software. So long as you comply with these terms, we
          grant you a worldwide, non-exclusive, personal, non-transferable,
          non-sublicensable, and non-assignable license to download, install,
          and run that software, solely to access our services.
        </p>
        <p>
          You may not copy, modify, create derivative works based upon,
          distribute, sell, lease, or sublicense any of our software or
          services. You also may not reverse engineer or decompile our software
          or services, attempt to do so, or assist anyone in doing so, unless
          you have our written consent or applicable law permits it.
        </p>
        <p>
          Although we are granting you this license, we retain any intellectual
          property rights we have in our software and services.
        </p>
        <p>
          <em>Open source.</em> Some of Discord’s services
          <a href="https://discord.com/acknowledgements">include software</a>
          subject to separate
          <a href="https://discord.com/licenses">open source license terms</a>,
          and your use of those services are subject to your compliance with
          those license terms, when applicable. We encourage you to review them,
          as some licenses may explicitly override these terms.
        </p>
        <p>
          <em>Third-party services.</em> Discord may allow you to access apps,
          bots, or other products, features, or services developed by third
          parties (“third-party services”). For example, third parties can build
          apps for content moderation or interactive games that server
          administrators can add to their servers on Discord, or that
          incorporate certain Discord-powered features or functions (such as
          messaging capabilities) into their services (such as games played off
          Discord). It’s your choice whether to use these third-party services
          and whether to participate in Discord servers or other spaces that
          incorporate them. You should review any terms and policies provided by
          the third parties before doing so as they govern your use of their
          services. While these third parties do need to follow all policies
          that apply to them (which may include these Terms, our
          <a href="https://discord.com/guidelines">Community Guidelines</a>,
          <a href="https://discord.com/developers/docs/legal"
            >Developer Terms of Service</a
          >, and
          <a href="https://discord.com/developers/docs/policy"
            >Developer Policy</a
          >), Discord is not responsible for any third-party services. The third
          parties control the operation, functionality, and availability of
          their services, including whether to make them available in our
          discovery surfaces. Discord does not warrant or endorse, and will not
          have any liability for, any third-party services. You may report
          third-party apps (including bots and Activities) that you think
          violate any of our applicable policies through this
          <a
            href="https://support.discord.com/hc/en-us/requests/new?ticket_form_id=12275528604823"
            >form</a
          >
          or reporting options we make available via our services. We have the
          right, but not the obligation, to review such reports and take
          enforcement actions at our discretion.
        </p>
      </div>
      <div id="7" class="rich-guidlines-negative_new w-richtext">
        <h2>Copyright</h2>
        <p>
          We respect the intellectual property of others and require our users
          to do the same. See our
          <a href="https://support.discord.com/hc/articles/4410339349655"
            >Copyright &amp; IP Policy</a
          >
          for information on how to file a copyright complaint.
        </p>
      </div>
      <div id="8" class="rich-guidlines-negative_new w-richtext">
        <h2>Discord’s paid services</h2>
        <p>
          We won’t charge you a fee to use the basic functionality of our
          services, but you may be able to pay for additional features and
          products. Discord’s
          <a href="https://discord.com/terms/paid-services-terms"
            >Paid Services Terms</a
          >
          also apply to any purchase you make using Discord’s supported purchase
          flows, and you may also be asked to agree to separate terms before
          purchasing or selling new offerings through Discord.
        </p>
      </div>
      <div id="9" class="rich-guidlines-negative_new w-richtext">
        <h2>Restrictions on your use of Discord’s services</h2>
        <p>
          When using our services, you must comply with these terms and all
          applicable laws, rules, and regulations, and you must only use the
          services for authorized and acceptable purposes. You must also adhere
          to our
          <a href="https://discord.com/guidelines">Community Guidelines</a> and
          other policies, which contain more detailed rules about your content
          and behavior when using Discord and how we enforce them on Discord.
        </p>
        <p>
          Fundamentally, do not do, try to do, or encourage or help others to do
          any of the following:
        </p>
        <ul role="list">
          <li>
            <strong
              >Don’t use the services to do harm to yourself or others.</strong
            >
            Among other things, this includes trying to gain access to another
            user’s account or any non-public portions of the services;
            infringing anyone else’s intellectual property rights or any other
            proprietary rights; exploiting, harassing, bullying, spamming,
            auto-messaging, or auto-dialing people through our services; and
            using our services to plan or cause real-world harm to someone else.
          </li>
          <li>
            <strong>Don’t use the services to do harm to Discord.</strong> Among
            other things, this includes trying to gain access to, intentionally
            overburdening, or attacking our systems; scraping our services
            without our written consent, including by using any robot, spider,
            crawler, scraper, or other automatic device, process, or software;
            selling, licensing, or otherwise commercializing content or data
            obtained from our services; transmitting viruses or other malicious
            code to our services; using any unauthorized software designed to
            modify the services; abusing or defrauding us or our payment
            systems; copying, dismantling, or reverse engineering any of our
            services or using our intellectual property without permission; and
            misusing our reporting or customer service mechanisms.
          </li>
          <li>
            <strong
              >Don’t use the services to do anything else that’s
              illegal.</strong
            >
            This includes using the services to plan or commit any crime or do
            anything else that is illegal.
          </li>
        </ul>
        <p>
          We encourage you to
          <a
            href="https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord"
            >report content</a
          >
          or conduct that you believe violates these restrictions. You can learn
          more about our approach to safety and content moderation in our
          <a
            href="https://discord.com/safety/our-approach-to-content-moderation"
            >Safety Center</a
          >.
          <strong
            >If you or someone else is in immediate danger, please contact your
            local law enforcement agency. Please note that you cannot contact
            law enforcement or other emergency services via our
            services.</strong
          >
        </p>
      </div>
      <div id="10" class="rich-guidlines-negative_new w-richtext">
        <h2>Term &amp; Termination</h2>
        <p>
          Your right to terminate. You’re free to stop using Discord’s services
          at any time and for any reason. To terminate this agreement, you may
          delete your Discord account through the Settings page in the Discord
          app (the gear icon next to your username) and discontinue use of the
          services. Certain provisions of these terms will survive termination
          as outlined below in the “Survival” section.<br /><br />Disabling your
          account limits the processing of your personal information as
          described in our
          <a href="https://discord.com/privacy">Privacy Policy</a>. Disabling
          your account does not terminate this agreement.
        </p>
        <p>
          Our right to terminate. Subject to applicable law, we reserve the
          right to suspend or terminate your account and/or your access to some
          or all of our services with or without notice, at our discretion for
          any reason, including but not limited to the following reasons:
        </p>
        <ul role="list">
          <li>
            You breach, or you encourage or help others to breach, these terms
            (including, our
            <a href="https://discord.com/guidelines">Community Guidelines</a>,
            our other policies, or additional terms that apply to specific
            services).
          </li>
          <li>
            We’re required to do so to comply with a legal requirement or court
            order.
          </li>
          <li>
            We reasonably believe termination is necessary to prevent harm to
            you, us, other users, or third parties.
          </li>
          <li>Your account has been inactive for more than two years.</li>
          <li>
            Continuing to allow your account to be active, giving you access to
            some or all services, or hosting your content creates risk for
            Discord, other users, or third parties.
          </li>
        </ul>
        <p>
          However, we will give you advance notice if reasonable to do so or
          required by applicable law.&nbsp;
        </p>
      </div>
      <div id="11" class="rich-guidlines-negative_new w-richtext">
        <h2>Appeals</h2>
        <p>
          We value transparency and work hard to give you context for the
          decisions we make. You can appeal any enforcement action we take under
          these terms or other policies, including terminations, suspensions, or
          content removals through this
          <a href="https://dis.gd/request">form</a> or available
          <a
            href="https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord"
            >in-app options</a
          >. If you reside in the European Union, your appeal must be submitted
          within six months of the day the relevant decision has been notified
          to you.
        </p>
      </div>
      <div id="12" class="rich-guidlines-negative_new w-richtext">
        <h2>Indemnity</h2>
        <p>
          You will indemnify and hold Discord and its officers, directors,
          employees and agents harmless from and against any claims,
          liabilities, damages, and costs (including reasonable legal and
          accounting fees) related to (a) your access to or use of our services
          or third-party services, (b) your content, (c) your violation of these
          terms, or (d) your negligence or willful misconduct.
        </p>
      </div>
      <div id="13" class="rich-guidlines-negative_new w-richtext">
        <h2>Services “AS IS”</h2>
        <p>
          We work hard to offer great services, but we can’t guarantee any
          minimum levels of quality of services (which may also depend on
          factors beyond our control, such as the quality of your internet
          access and equipment). TO THE FULLEST EXTENT PERMITTED BY LAW,
          DISCORD, ITS AFFILIATES, AND THEIR RESPECTIVE SUPPLIERS MAKE NO
          WARRANTIES, EITHER EXPRESS OR IMPLIED, ABOUT THE SERVICES. THE
          SERVICES ARE PROVIDED “AS IS.” WE CANNOT AND DO NOT REPRESENT OR
          WARRANT THAT THE SERVICES WILL ALWAYS BE SECURE OR ERROR-FREE OR THAT
          THE SERVICES WILL ALWAYS FUNCTION WITHOUT DELAYS, DISRUPTIONS, OR
          IMPERFECTIONS. WE ALSO DISCLAIM ANY IMPLIED WARRANTIES OF
          MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, QUIET ENJOYMENT,
          AND NON-INFRINGEMENT, AND ANY WARRANTIES ARISING OUT OF COURSE OF
          DEALING OR USAGE OF TRADE. THE LAWS OF CERTAIN JURISDICTIONS OR STATES
          DO NOT ALLOW LIMITATIONS ON IMPLIED WARRANTIES. TO THE EXTENT SUCH
          WARRANTIES CANNOT BE DISCLAIMED UNDER THE LAWS OF YOUR JURISDICTION,
          WE LIMIT THE DURATION AND REMEDIES OF SUCH WARRANTIES TO THE FULL
          EXTENT PERMISSIBLE UNDER THOSE LAWS.
        </p>
      </div>
      <div id="14" class="rich-guidlines-negative_new w-richtext">
        <h2>Data Charges</h2>
        <p>
          You are responsible for any mobile charges that you may incur for
          using our services. This includes data charges and charges for
          messaging, such as SMS, MMS, or other messaging protocols or
          technologies. If you are not sure what you may be charged, you should
          ask your mobile service provider before using our services.
        </p>
      </div>
      <div id="15" class="rich-guidlines-negative_new w-richtext">
        <h2>Limitation of liability</h2>
        <p>
          WE DON’T EXCLUDE OR LIMIT OUR LIABILITY TO YOU WHERE IT WOULD BE
          ILLEGAL TO DO SO. IN JURISDICTIONS WHERE THE BELOW TYPES OF EXCLUSIONS
          AREN’T ALLOWED, WE’RE RESPONSIBLE TO YOU ONLY FOR LOSSES AND DAMAGES
          THAT ARE A REASONABLY FORESEEABLE RESULT OF OUR FAILURE TO USE
          REASONABLE CARE AND SKILL OR OUR MATERIAL<strong> </strong>BREACH OF
          OUR CONTRACT WITH YOU. THIS PARAGRAPH DOESN’T AFFECT CONSUMER RIGHTS
          THAT CAN’T BE WAIVED OR LIMITED BY ANY CONTRACT OR AGREEMENT.
        </p>
        <p>
          THE INFORMATION PRESENTED ON OR THROUGH THE SERVICES IS MADE AVAILABLE
          SOLELY FOR INFORMATIONAL PURPOSES. WE DO NOT CONFIRM THE ACCURACY,
          COMPLETENESS, OR USEFULNESS OF THE INFORMATION. ANY RELIANCE YOU PLACE
          ON SUCH INFORMATION IS SOLELY AT YOUR OWN RISK.
        </p>
        <p>
          IN JURISDICTIONS WHERE EXCLUSIONS OR LIMITATIONS OF LIABILITY ARE
          ALLOWED, NEITHER DISCORD, ITS AFFILIATES, NOR OUR SUPPLIERS INVOLVED
          IN CREATING, PRODUCING, OR DELIVERING THE SERVICES WILL BE LIABLE, TO
          THE MAXIMUM EXTENT PERMITTED UNDER APPLICABLE LAW, FOR ANY INCIDENTAL,
          SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES, OR DAMAGES FOR LOST
          PROFITS, LOST REVENUES, LOST SAVINGS, LOST BUSINESS OPPORTUNITY, LOSS
          OF DATA OR GOODWILL, SERVICE INTERRUPTION, COMPUTER DAMAGE OR SYSTEM
          FAILURE, OR THE COST OF SUBSTITUTE SERVICES OF ANY KIND ARISING OUT OF
          OR IN CONNECTION WITH THESE TERMS OR FROM THE USE OF OR INABILITY TO
          USE THE SERVICES, WHETHER BASED ON WARRANTY, CONTRACT, STATUTE, TORT
          (INCLUDING NEGLIGENCE), PRODUCT LIABILITY, OR ANY OTHER LEGAL THEORY,
          AND WHETHER OR NOT DISCORD OR ITS SUPPLIERS HAVE BEEN INFORMED OF THE
          POSSIBILITY OF SUCH DAMAGE, EVEN IF A LIMITED REMEDY PROVIDED IN THESE
          TERMS IS FOUND TO HAVE FAILED OF ITS ESSENTIAL PURPOSE.
        </p>
        <p>
          BESIDES THE TYPES OF LIABILITY WE CANNOT LIMIT BY LAW (AS DESCRIBED IN
          THIS SECTION), DISCORD LIMITS OUR LIABILITY TO YOU TO THE GREATER OF
          (A) THE AMOUNTS YOU HAVE PAID US IN THE THREE MONTHS BEFORE YOU FIRST
          ASSERT A CLAIM OR (B) $100 USD (OR THE EQUIVALENT IN YOUR LOCAL
          CURRENCY).
        </p>
        <p>
          DISCORD ISN’T LIABLE FOR THE CONDUCT OR CONTENT, WHETHER ONLINE OR
          OFFLINE, OF ANY USER OF OUR SERVICES.
        </p>
        <p>
          THE EXCLUSIONS AND LIMITATIONS OF DAMAGES SET FORTH ABOVE ARE
          FUNDAMENTAL ELEMENTS OF THE BASIS OF THE BARGAIN BETWEEN DISCORD AND
          YOU. THE LIMITATION OF LIABILITY DESCRIBED ABOVE SHALL APPLY FULLY TO
          RESIDENTS OF NEW JERSEY.
        </p>
      </div>
      <div id="16" class="rich-guidlines-negative_new w-richtext">
        <h2>Settling disputes between you and Discord</h2>
        <p>
          PLEASE READ THIS SECTION CAREFULLY. IT AFFECTS YOUR LEGAL RIGHTS,
          INCLUDING YOUR RIGHT TO FILE OR PARTICIPATE IN A LAWSUIT IN COURT AND
          LIMITING YOUR RIGHTS TO RESOLVE YOUR DISPUTE AS PART OF A CLASS OR
          REPRESENTATIVE ACTION.
        </p>
        <p>
          <strong
            >This section applies to any and all disputes between you and
            Discord.</strong
          >&nbsp; “Disputes” means all disagreements between us including but
          not limited to claims arising out of or relating to any aspect of the
          relationship between us, these terms, or the services, whether based
          in contract, tort, statute, fraud, misrepresentation or any other
          legal theory (each a “Dispute” and collectively “Disputes”).
        </p>
        <p>
          <strong>“Informal Dispute Resolution.”</strong>&nbsp; Most Disputes
          can be resolved informally. If you have an issue with the services or
          Discord, you agree that you will reach out to us and use good faith
          efforts to settle the Dispute informally through negotiation before
          initiating a lawsuit or arbitration. This requires submitting
          Discord's Dispute Resolution Form available at
          <a href="http://dis.gd/disputes">dis.gd/disputes</a> completely and
          accurately. This form must be provided on an individual basis and you,
          along with your counsel if you have one, must be available personally
          for a telephone or videoconference to resolve your claims, unless
          Discord states in writing that you are not personally required to
          attend.
        </p>
        <p>
          If the Dispute is not resolved within 60 days after receipt of the
          form, you and Discord agree to resolve any remaining Dispute through
          further informal discussions or one of the formal dispute resolution
          provisions below.
        </p>
        <p>
          This Informal Dispute Resolution process, including your personal
          participation in the meet and confer is a prerequisite and condition
          precedent to commencing any formal dispute resolution proceeding. You
          and Discord (the “Parties”) agree that any applicable statute of
          limitations period and filing fees or other deadlines will be tolled
          while the Parties engage in this Informal Dispute Resolution process.
          The Parties further agree that whether a complaining Party has
          satisfied the requirements of this Informal Dispute Resolution
          process, including whether a form was properly submitted or contained
          all required information, is an issue that can be decided by a court
          as a prerequisite to arbitration.
        </p>
        <p>
          If you reside in the European Union, you may also be entitled to
          submit your complaint to the Out-of-Court Dispute Settlement (“OCDS”)
          mechanism under DSA Article 21. Note that a submission via the OCDS
          mechanism alone, without submitting Discord's Dispute Resolution Form
          available at
          <a href="http://dis.gd/disputes">dis.gd/disputes</a> completely and
          accurately, will not toll the applicable statutes of limitations or
          other deadlines.
        </p>
        <p>
          <strong
            >Governing Law, Jurisdiction, Class Action Waiver and Time
            Limitation.</strong
          >
        </p>
        <p>EXCEPT WHERE PROHIBITED BY APPLICABLE LAW:</p>
        <p>
          <strong>Choice of Law</strong>. These terms and all Disputes between
          you and Discord, whether in arbitration or court (if a Dispute is
          non-arbitrable under these terms for any other reason), shall be
          governed by the law of the United States and the laws of California,
          without regard to conflicts of law provisions—in other words, any
          federal law or California law, including any conflict of law
          principle, that would provide for the application of the laws of
          another jurisdiction other than the United States or California shall
          not apply.
        </p>
        <p>
          <strong>Venue and Jurisdiction</strong>. By agreeing to these terms,
          you and Discord agree that to the extent any Dispute is not
          arbitrable—including any arbitration-related litigation, such as a
          motion to compel arbitration, to stay proceedings pending arbitration,
          or to confirm, modify, vacate, or enter judgment on an arbitration
          award—the Dispute must be resolved exclusively by a court of competent
          jurisdiction, federal or state (including small claims court), located
          in the County of New Castle, Delaware, and no other court. You and
          Discord consent to the exercise of personal jurisdiction over you by
          such courts with respect to any such Dispute.
        </p>
        <p>
          If you are a consumer residing in the European Union, this clause and
          these terms in general do not affect any mandatory consumer rights you
          may have under your local law, and all Disputes arising in connection
          with the services and/or these terms shall be submitted to the
          exclusive jurisdiction of the court of Amsterdam, the Netherlands or,
          if you are a consumer, to a court in your domicile if in an EU Member
          State.
        </p>
        <p>
          <strong>Class Action Waiver.</strong>&nbsp; You agree that any Dispute
          between you and Discord that for any reason is not subject to the
          “Agreement to Arbitrate” section below may only be pursued by you on
          an individual basis, and you may not bring a claim as a plaintiff or a
          class member in a class, collective, or representative action. To the
          extent a Dispute between you and Discord is subject to arbitration,
          the provisions set forth in the “Agreement to Arbitrate” apply,
          including those regarding class arbitration, private attorney general
          arbitration, arbitration involving joint or consolidated claims, and
          batching.
        </p>
        <p>
          <strong>Time for Initiating a Claim.</strong> No action, regardless of
          form, arising out of or relating to a Dispute may be brought by either
          Party more than one (1) year after the cause of action has accrued.
        </p>
        <p>
          PLEASE READ THIS SECTION CAREFULLY – IT MAY SIGNIFICANTLY AFFECT YOUR
          LEGAL RIGHTS, INCLUDING YOUR RIGHT TO FILE A LAWSUIT IN COURT. IF
          YOU’RE A U.S. OR CANADIAN RESIDENT YOU AGREE TO THE FOLLOWING
          “AGREEMENT TO ARBITRATE” WHICH, CONTAINS MANDATORY ARBITRATION
          PROVISIONS.&nbsp; IF YOU’RE NOT A U.S. OR CANADIAN RESIDENT, BUT
          CHOOSE TO INITIATE ARBITRATION, YOU ALSO AGREE TO THE FOLLOWING
          “AGREEMENT TO ARBITRATE” AND AGREE TO THE APPOINTMENT OF A US
          ARBITRATOR AND THE FOLLOWING BINDING ARBITRATION PROVISIONS.
        </p>
        <p><strong>Agreement to Arbitrate.</strong></p>
        <p>
          The “Agreement to Arbitrate” includes all provisions following this
          heading, through and including the paragraph titled “Changes to this
          Agreement to Arbitrate.”
        </p>
        <p>
          Only after engaging in the Informal Dispute Resolution process set
          forth in these Terms, and only after those efforts fail to resolve the
          Dispute, then either Party may initiate binding arbitration as the
          sole means to resolve Disputes, subject to the terms of this Agreement
          to Arbitrate and the applicable arbitration rules.
        </p>
        <p>
          You and Discord (collectively the “Parties”) agree that this Agreement
          to Arbitrate is made pursuant to a transaction involving interstate
          commerce, and shall be governed by the Federal Arbitration Act
          (“FAA”), 9 U.S.C. §§ 1-16.
        </p>
        <p>
          This Agreement to Arbitrate is intended to be interpreted broadly, and
          it applies to all Disputes between the Parties, including: (1) claims
          that arose, were asserted, or involve facts occurring before the
          existence of this Agreement to Arbitrate or any prior agreement; (2)
          claims that may arise after the termination of this Agreement to
          Arbitrate. This Agreement to Arbitrate supersedes any prior
          arbitration agreement between Discord and you.
        </p>
        <p>
          <strong
            >Delegation of Arbitrability. The Parties clearly and unmistakably
            agree that the arbitrator, and not any federal, state, or local
            court or agency, shall have exclusive authority to resolve any
            question, dispute, or controversy concerning the existence, scope,
            validity, enforceability, or applicability of this Agreement to
            Arbitrate, including whether any particular claim or dispute is
            subject to arbitration and whether all or any part of this Agreement
            to Arbitrate is void or voidable. This delegation shall be
            enforceable to the fullest extent permitted by the FAA, subject only
            to the express exceptions set forth below in the paragraph titled
            "Exceptions."</strong
          >
        </p>
        <p>
          Subject to the "Delegation of Arbitrability" paragraph above and the
          "Exceptions" paragraph below, the arbitrator shall have exclusive
          authority to resolve all Disputes and any dispute regarding the
          payment of administrative or arbitrator fees (including the timing of
          such payments and remedies for nonpayment). The arbitrator shall be
          empowered to grant whatever relief would be available in a court under
          law or in equity. The arbitrator has the right to impose sanctions in
          accordance with the arbitration provider rules and procedures for any
          frivolous claims or submissions the arbitrator determines have not
          been filed in good faith, as well as for a Party's failure to comply
          with this Agreement to Arbitrate or the Informal Dispute Resolution
          process.
        </p>
        <p>
          ARBITRATION MEANS THAT YOU WAIVE YOUR RIGHT TO A JURY TRIAL. In some
          instances, the costs of arbitration could exceed the costs of
          litigation and the right to discovery may be more limited in
          arbitration than in court. YOU HEREBY ACKNOWLEDGE AND AGREE THAT YOU
          AND DISCORD ARE EACH WAIVING THE RIGHT TO A TRIAL BY JURY TO THE
          MAXIMUM EXTENT PERMITTED BY LAW.
        </p>
        <p>
          <strong>‍Arbitration Rules.</strong> For residents of the state of
          California, or Mass Arbitrations involving any residents of the state
          of California, the arbitration will be administered by ADR Services,
          Inc. (“ADR Services”) (<a href="https://www.adrservices.com/"
            >https://www.adrservices.com/</a
          >).&nbsp; For residents of all states other than California, and Mass
          Arbitrations involving no residents of California, the arbitration
          will be administered by National Arbitration and Mediation ("NAM") and
          resolved before a single arbitrator. For residents of all states other
          than California if, and only if, NAM is not available to arbitrate,
          the alternative arbitrator shall be ADR Services, Inc. (“ADR
          Services”) (<a href="https://www.adrservices.com/"
            >https://www.adrservices.com/</a
          >).
        </p>
        <p>
          Except as modified by this Agreement to Arbitrate, NAM will administer
          any arbitration in accordance with the NAM “Comprehensive Dispute
          Resolution Rules and Procedures,” “Fees For Disputes When One of the
          Parties is a Consumer,” and the “Mass Filing Supplemental Dispute
          Resolution Rules and Procedures” in effect at the time any demand for
          arbitration is filed with NAM, excluding any rules or procedures
          permitting class or representative actions. The applicable NAM rules
          and procedures are available at
          <a href="https://www.namadr.com/">www.namadr.com</a> or by emailing
          National Arbitration and Mediation’s Commercial Department at
          commercial@namadr.com.
        </p>
        <p>
          Except as modified by this Agreement to Arbitrate, ADR Services will
          administer any arbitration in accordance with the ADR Services
          Arbitration Rules and General Fee Schedule in effect at the time any
          demand for arbitration is filed with ADR Services, including its rules
          regarding “Mass Arbitrations,” and excluding any rules permitting
          class or representative actions.&nbsp; The applicable ADR Services
          rules and procedures are available at
          <a href="http://www.adrservices.com/">www.adrservices.com</a>.
        </p>
        <p>
          If the amount in controversy does not exceed $10,000, and you do not
          seek injunctive or declaratory relief, then the arbitration will be
          conducted solely on the basis of documents you and Discord submit to
          the arbitrator, unless the arbitrator determines that a hearing is
          necessary or applicable law requires otherwise. If the amount in
          controversy exceeds $10,000 or seeks declaratory or injunctive relief,
          either Party may request (or the arbitrator may determine) to hold a
          hearing, which may be in-person, via videoconference, or via telephone
          conference. You and Discord agree that the parties shall have the
          right to file early dispositive motions before the opening discovery
          in the arbitration.
        </p>
        <p>
          <strong>‍Arbitration Costs.</strong> ADR Services and NAM set forth
          fees for their services, which are available from each provider. If
          Discord is the Party initiating an arbitration against you, Discord
          will pay all costs associated with the arbitration, including the
          entire filing fee. If you initiate an arbitration against Discord,
          costs will be determined in accordance with the Rules for the
          applicable arbitration provider, to the extent allowed by law. In all
          arbitrations, unless otherwise required by law or the arbitration
          provider’s rules, you are responsible for all other additional
          arbitration costs incurred, including attorney’s fees and expert
          witness costs.
        </p>
        <p>
          The Parties agree that the arbitration provider has discretion to
          modify the amount or timing of any administrative or arbitration fees
          due under the applicable rules where it deems appropriate, provided
          that such modification does not increase the costs to you, and you
          waive any objection to such fee modification. The Parties also agree
          that a good-faith challenge by either Party to the fees imposed by an
          arbitration provider does not constitute a default, waiver, or breach
          of this Section while such challenge remains pending before the
          arbitration provider, the arbitrator, and/or a court of competent
          jurisdiction and all due dates for those fees shall be tolled during
          the pendency of such challenge.
        </p>
        <p>
          <strong>Offer of Judgment.</strong> At least 14 days before the date
          set for an arbitration hearing, any Party may serve an offer in
          writing upon the other Party to allow judgment on specified terms. If
          the offer made by the offering Party is not accepted by the other
          Party, and the other Party fails to obtain a more favorable award, the
          other Party will not recover its post-offer costs and will pay the
          offering Party’s costs from the time of the offer.
        </p>
        <p>
          <strong>Arbitration Decision.</strong> The decision of the arbitrator
          will be in writing and binding on you and Discord, and judgment to
          enforce the decision may be entered by any court of competent
          jurisdiction.
        </p>
        <p>
          For the avoidance of doubt, the arbitrator's exclusive authority over
          questions of arbitrability, as set forth in the "Delegation of
          Arbitrability" paragraph above, extends to all Disputes arising out of
          or relating to the interpretation, applicability, enforceability, or
          formation of these terms. The arbitrator must follow these terms and
          can award the same damages and relief as a court. The arbitrator has
          the right to impose sanctions in accordance with the arbitration
          provider’s rules and procedures for any frivolous claims, improper
          claims, or submissions the arbitrator determines have not been filed
          in good faith, as well as for a Party's failure to comply with this
          Agreement to Arbitrate or claims filed on behalf of a claimant who is
          not party to this agreement. No arbitration award or decision will
          have any preclusive effect as to issues or claims in any dispute with
          anyone who is not a named party to the arbitration.
        </p>
        <p>
          <strong>Arbitration Location</strong>. &nbsp; Except as provided below
          in the “Mass Filings” section, if you are a resident of the United
          States and initiate arbitration, such arbitration will take place in
          the County where you reside, or if no arbitrator is available in that
          County, then at the closest arbitration location available in the
          state. If Discord initiates arbitration, and for residents in Canada,
          arbitration shall be initiated in the County of New Castle, Delaware,
          United States of America, unless you and Discord otherwise agree or
          unless the designated arbitrator determines, based on a written
          objection, that such venue would be unreasonably burdensome to any
          Party, in which case the arbitrator shall have the discretion to
          select another venue despite either Party’s initial selection. For any
          arbitration conducted, the Parties agree to submit to the personal
          jurisdiction of any federal or state court in New Castle County,
          Delaware, in order to compel arbitration, to stay proceedings pending
          arbitration, or to confirm, modify, vacate or enter judgment on the
          award entered by the arbitrator; and in connection with any such
          proceeding, the Parties hereby waive any and all jurisdictional and
          venue defenses otherwise available. The Parties agree that arbitration
          may take place exclusively by video, where such arrangements are
          acceptable to the appointed arbitrator.
        </p>
        <p><strong>Mass Filings.</strong></p>
        <p>
          For arbitrations before NAM (or any substitute provider for NAM that
          is agreed upon by the Parties or appointed by a court, due to NAM’s
          unavailability for any reason), to increase the efficiency of
          administration and resolution of arbitrations, in the event 100 or
          more similar arbitration demands (those asserting the same or
          substantially similar facts or claims, and seeking the same or
          substantially similar relief) presented by or with the assistance or
          coordination of the same law firm(s) or organization(s) are submitted
          to NAM against Discord within reasonably close temporal proximity
          ("Mass Filing"), the Parties agree (i) to administer the Mass Filing
          in batches of 100 demands per batch (to the extent there are fewer
          than 100 arbitration demands left over after the batching described
          above, a final batch will consist of the remaining demands) with only
          one batch filed, processed, and adjudicated at a time; (ii) to
          designate one arbitrator for each batch; (iii) to accept applicable
          fees, including any related fee reduction determined by NAM; (iv) that
          10% of the anticipated total number of batches for the Mass Filing may
          proceed simultaneously as set forth in this batching provision and
          Agreement to Arbitrate, but no other demands for arbitration that are
          part of the Mass Filing may be filed, processed, or adjudicated until
          the completion of the “Mediation Period” described below, and after a
          prior batch of 100 is filed, processed, and adjudicated; (v) that fees
          associated with a demand for arbitration included in a Mass Filing,
          including fees owed by Discord and the claimants, shall only be due
          after your demand for arbitration is included in a set of batch
          proceedings and that batch is properly designated for filing,
          processing, and adjudication; and (vi) that the staged process of
          batched proceedings, with each set including 100 demands, shall
          continue until each demand (including your demand) is adjudicated or
          otherwise resolved. Arbitrator selection for each batch shall be
          conducted in accordance with the applicable NAM rules and procedures
          for such selection and shall be subject to any rights to strike an
          arbitrator provided under applicable state law if the rights granted
          by law exceed those provided for in the NAM rules.&nbsp;
          Notwithstanding the Section entitled “Arbitration Location,” for
          arbitrations subject to this “Mass Filings” Section, the arbitrator
          will determine the location where the proceedings will be conducted.
          <strong
            >You agree to cooperate in good faith with Discord, the arbitrator,
            and the arbitration provider to implement such a “batch approach” or
            other similar approach to provide for an efficient resolution of
            claims, including the payment of combined reduced fees, set by NAM
            in its discretion, for each batch of claims.</strong
          >&nbsp; Any disagreement between the Parties as to whether this
          provision applies or as to the process or procedure for batching, or
          whether any demands are properly brought and may be included in a
          batch, shall be resolved by a procedural arbitrator appointed by NAM.
          This "Batch Arbitration" provision shall in no way be interpreted as
          increasing the number of claims necessary to trigger the applicability
          of NAM’s Mass Filing Supplemental Dispute Resolution Rules and
          Procedures or authorizing class arbitration of any kind. If your
          demand for arbitration is included in the Mass Filing, any statute of
          limitation applicable to your claims will remain tolled until your
          demand for arbitration is decided, withdrawn, or is settled.
        </p>
        <p>
          For arbitrations before NAM, the results of the first completely
          adjudicated batch of demands will be given to a NAM mediator selected
          from a group of 5 mediators proposed by NAM, with Discord and the
          remaining claimants’ counsel being able to strike one mediator each
          and then rank the remaining mediators and the highest collectively
          ranked mediator being selected. The selected mediator will try to
          facilitate a resolution of the remaining demands in the Mass Filing.
          After the results of the first batch are provided to the mediator,
          Discord, the remaining claimants and their counsel, and the mediator
          will have 90 days (the <strong>“Mediation Period”</strong>) to agree
          on a resolution or substantive methodology for resolving the
          outstanding demands. If the Parties are unable to resolve the
          outstanding demands during the Mediation Period and cannot agree on a
          methodology for resolving them through further arbitrations, either
          Discord or any remaining claimant may opt out of the arbitration
          process (“Mass Arbitration Opt Out”) and have the demand(s) proceed in
          a court of competent jurisdiction. Notice of the Mass Arbitration Opt
          Out will be provided in writing within 60 days of the close of the
          Mediation Period. If neither Discord nor the remaining claimants
          decide to trigger the Mass Arbitration Opt Out and they cannot agree
          to a methodology for resolving the remaining demands through further
          arbitration, the arbitrations will continue with the batching
          process.&nbsp; Absent notice of a Mass Arbitration Opt Out, the
          arbitrations will proceed in the order determined by the sequential
          numbers assigned to demands in the Mass Filing.
        </p>
        <p>
          <strong>Arbitration Proceedings at ADR Services.</strong>&nbsp; Except
          as set forth in this provision, the paragraphs in the “Mass Filings”
          provision shall not apply to arbitrations proceeding at ADR Services,
          which the Parties agree shall be governed by ADR Services Rules,
          including ADR Services’ rules applicable to “Mass Filings”.&nbsp; For
          Mass Filings at ADR Services, the Parties also agree that after 10% of
          the total number of cases that are subject to the Mass Filings have
          been resolved, Discord and the remaining claimants shall participate
          in a mediation, and at the conclusion of that process, if the Parties
          are unable to resolve the outstanding demands and cannot agree on a
          methodology for resolving them through further arbitrations, either
          Discord or any remaining claimant may opt out of the arbitration
          process.
        </p>
        <p>
          <strong>‍Opt-out.</strong> You can decline this
          <strong>Agreement to Arbitrate</strong>–and no other provision of
          these terms–by emailing an opt-out notice to
          arbitration-opt-out@discord.com within 30 days of December 22, 2026 or
          when you first register your Discord account, whichever is later;
          otherwise, you shall be bound to arbitrate Disputes in accordance with
          the terms of these paragraphs. If you opt out of the Agreement to
          Arbitrate, Discord also will not be bound by it and there shall be no
          arbitration agreement existing between you and Discord, whether under
          these or prior arbitration provisions.&nbsp; If you opt out of the
          Agreement to Arbitrate, you may exercise your right to a trial by jury
          or judge, as permitted by applicable law, but any prior existing
          agreement to arbitrate Disputes will not apply to claims not yet
          filed.&nbsp; If you opt out of the Agreement to Arbitrate, you will
          not be opting out of any other provision of these terms and you agree
          to be bound by all other provisions of these terms, which shall remain
          in effect as allowable by law.
        </p>
        <p>
          <strong>‍Exceptions.</strong> You or Discord may still pursue claims,
          if they qualify, exclusively in a small claims court in the United
          States on an individual basis for Disputes and actions within the
          scope of such court’s jurisdiction, regardless of what forum the
          filing Party initially chose, and you and Discord both consent to
          venue and personal jurisdiction in that court. The small claims court,
          and not any arbitrator or arbitration provider, shall have the
          exclusive authority to resolve Disputes regarding whether a Dispute is
          properly within the jurisdiction of a small claims court.
          Additionally, Disputes concerning patents, copyrights, moral rights,
          trademarks, and trade secrets and claims of piracy or unauthorized use
          of our services will not be subject to arbitration. Either Party may
          also seek a declaratory judgment or other equitable relief in a court
          of competent jurisdiction regarding whether a Party’s claims are
          time-barred or may be brought in small claims court. Seeking such
          relief shall not waive a Party’s right to arbitration under this
          agreement, and any filed arbitrations related to any action filed
          pursuant to this paragraph shall automatically be stayed (and any
          applicable statute of limitations tolled) pending the outcome of such
          action. Either Party may elect to have Disputes regarding whether a
          complaining Party has satisfied the Informal Dispute Resolution
          procedures set forth above resolved by a court as a precursor to
          arbitration; otherwise it shall be resolved in the arbitration.
        </p>
        <p>
          <strong>Class Arbitration and Collective Relief Waiver.</strong> IF
          YOU’RE A U.S. RESIDENT, EXCEPT AS PROVIDED HEREIN, UNLESS DISCORD
          AGREES OTHERWISE IN A SEPARATE WRITING, YOU AND DISCORD AGREE THAT
          EACH MAY BRING CLAIMS AGAINST THE OTHER ONLY IN OUR INDIVIDUAL
          CAPACITY, AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED
          CLASS OR REPRESENTATIVE PROCEEDING AND THE ARBITRATOR MAY AWARD RELIEF
          ONLY IN FAVOR OF THE INDIVIDUAL PARTY SEEKING RELIEF AND ONLY TO THE
          EXTENT NECESSARY TO RESOLVE AN INDIVIDUAL PARTY’S CLAIM. Where Discord
          does consent to consolidation, consolidation may be allowed by
          agreement or where ordered by a Procedural or Threshold Arbitrator at
          ADR Services or NAM and you agree to accept such consolidation. In
          cases consolidated pursuant to this paragraph, the relief may cover
          the consolidated claims.
        </p>
        <p>
          If the paragraph titled “Class Arbitration and Collective Relief
          Waiver,” the paragraph titled “Mass Filings,” or ADR Service’s Mass
          Arbitration rules are&nbsp; found unenforceable, then the “Agreement
          to Arbitrate” section will be null and void.&nbsp; If any other
          provision is found to be invalid, unenforceable or illegal, or
          otherwise conflicts with the rules of the applicable arbitration
          provider, then the balance of this Agreement to Arbitrate shall remain
          in effect and shall be construed in accordance with its terms as if
          the invalid, unenforceable, illegal or conflicting provision were not
          contained herein.
        </p>
        <p>
          This subsection does not prevent you or Discord from participating in
          a class-wide settlement of claims.
        </p>
        <p>
          <strong>Changes to this Agreement to Arbitrate:</strong> Discord will
          provide 30 days’ notice of the date of any material changes to this
          Agreement to Arbitrate. Changes will become effective on the 30th day
          and apply to all claims not yet filed, regardless of when they
          accrued. If you consent to these terms on or before the 30th day or
          continue to use the site after the 30th day, you agree that any
          unfiled claims of which Discord does not have actual notice under the
          Informal Dispute Resolution process are subject to the revised clause.
          If you reject any such changes by opting out of the Agreement to
          Arbitrate, you may exercise your right to a trial by jury or judge, as
          permitted by applicable law, but there shall be deemed to be no
          arbitration agreement between you and Discord and any prior existing
          agreement to arbitrate Disputes under a prior version of the Agreement
          to Arbitrate will not apply to claims not yet filed. If Discord
          changes this Agreement to Arbitrate after the date you first accepted
          this agreement (or accepted any subsequent changes to this agreement),
          you agree that your continued use of the Discord product(s) or
          services 30 days after such change will be deemed acceptance of those
          changes. If you do not agree to such change, you may opt out of this
          Agreement to Arbitrate by emailing an opt-out notice to
          arbitration-opt-out@discord.com before the 30 day period expires.
        </p>
      </div>
      <div id="17" class="rich-guidlines-negative_new w-richtext">
        <h2>More important stuff</h2>
        <p>
          You have certain rights that, by law, can’t be limited by these terms,
          and we in no way intend to restrict those rights in these terms. The
          term “including” as used in these terms means “including without
          limitation.”
        </p>
        <p>
          <strong>Entire agreement.</strong> These terms cover the entire
          agreement between you and Discord for your use of our services.
        </p>
        <p>
          <strong>Additional terms.</strong> Where additional terms apply to our
          products or services, the additional terms will control with respect
          to your use of that product or service to the extent of any conflict
          with these terms. Additional information about our services is
          provided for users in Austria
          <a href="https://discord.com/terms/eecc-addendum">here</a>.
        </p>
        <p>
          <strong>Bug reporting.</strong> We support the responsible reporting
          of security vulnerabilities. To report a security issue, please visit
          <a href="https://discord.com/security">https://discord.com/security</a
          >.
        </p>
        <p>
          <strong>Export Control.</strong> You agree to comply with all
          applicable import, export, and re-export control laws and
          restrictions, including but not limited to those of the European Union
          and its member states, the U.S. Department of Commerce Export
          Administration Regulations (“EAR”) and economic sanctions maintained
          by the U.S. Office of Foreign Assets Control (“OFAC”), and the
          International Traffic in Arms Regulations (“ITAR”), and will not use
          the services to cause a violation of such laws or regulations. You
          agree to not use our services to store or distribute content that is
          subject to export controls, unless you have obtained all required
          government export authorizations. Further, you represent and warrant
          that you are not on any government list of prohibited or restricted
          parties, or otherwise subject to equivalent restrictions, as specified
          in the laws and regulations listed above or in your country’s laws.
          You may not download or use our services if you are located in a
          country or region subject to U.S. or E.U. government embargo
          (including Cuba, Iran, North Korea, Syria, and the Crimea region)
          unless that use is authorized by the United States and other relevant
          authorities.
        </p>
        <p>
          <strong>Waiver, severability, and assignment.</strong> If you fail to
          follow these terms and we don’t immediately act, that doesn’t mean
          we’re giving up any of our legal rights (such as acting in the
          future). If any part of these terms ends up being invalid or
          unenforceable based on a decision by any court or competent authority,
          the rest of these terms will not be affected. You may not assign these
          terms to anyone else without our written consent. We may assign our
          rights to any of our affiliates or subsidiaries, or to any successor
          in interest of any business associated with our services.
        </p>
        <p>
          <strong>Survival.</strong> Any part of these terms that by their
          nature should survive after termination of these terms will survive.
          As permitted under applicable law, this includes but may not be
          limited to the following:
        </p>
        <ul role="list">
          <li>
            Our rights to
            <a
              href="https://support.discord.com/hc/en-us/articles/5431812448791-How-long-Discord-keeps-your-information"
              >retain and display certain data</a
            >;
          </li>
          <li>Any amounts owed will remain due;</li>
          <li>
            Any indemnification obligations (as applicable) such as those listed
            under the “Indemnity” section;
          </li>
          <li>
            Any disclaimer of warranties such as those under the “Services ‘AS
            IS’” section;
          </li>
          <li>
            Any applicable limitation of liability such as those under the
            “Limitation of Liability” section;
          </li>
          <li>
            Any dispute resolution provisions, including the arbitration
            agreement, such as those under the “Settling disputes between you
            and Discord” section.<br />‍
          </li>
        </ul>
        <p>
          <strong>Updates to these terms.</strong> We may decide to update these
          terms for any reason including: (1) to reflect changes to our services
          or our business, (2) for legal or regulatory reasons, (3) to prevent
          abuse on or of our services, or (4) to better protect or serve users
          of our services. If these changes materially affect your Discord use
          or your legal rights, we’ll give you reasonable advance notice (unless
          the updates are urgent). If you continue to use our services after the
          changes have taken effect, it means that you agree to the changes. If
          you don’t agree, you must stop using our services.
        </p>
        <p>
          <strong>Apple App Store.</strong> If you download the Discord app from
          the Apple App Store or use our app on an iOS device, the below
          paragraph applies to you.
        </p>
        <p>
          These terms grant a non-transferable license to use the Discord App on
          any Apple/Mac product that you might own or control and as permitted
          by Apple’s policies. Apple has no obligation to furnish any
          maintenance and support services with respect to the Discord app. If
          the app fails to conform to any applicable warranty, you may notify
          Apple and Apple will refund the app purchase price to you (if
          applicable) and, to the maximum extent permitted by applicable law,
          Apple will have no other warranty obligation whatsoever with respect
          to the Discord app. Apple is not responsible for addressing any claims
          by you or any third party relating to the Discord app or your
          possession and use of it, including, but not limited to: (i) product
          liability claims; (ii) any claim that the Discord app fails to conform
          to any applicable legal or regulatory requirement; and (iii) claims
          arising under consumer protection or similar legislation. Apple is not
          responsible for the investigation, defense, settlement and discharge
          of any third-party claim that your possession and use of the Discord
          app infringe that third party’s intellectual property rights. Apple
          and its subsidiaries are third-party beneficiaries of these terms, and
          upon acceptance of the terms, Apple will have the right (and will be
          deemed to have accepted the right) to enforce these terms against you
          as a third-party beneficiary thereof. You represent and warrant that
          (i) you are not located in a country that is subject to a U.S.
          Government embargo, or that has been designated by the U.S. Government
          as a terrorist-supporting country; and (ii) you are not listed on any
          U.S. Government list of prohibited or restricted parties. You must
          also comply with any applicable third-party terms of service when
          using the Discord app.
        </p>
        <h2>Contacting each other</h2>
        <p>
          If you have any questions about, or wish to contact us in connection
          with, these terms, please contact us at privacy@discord.com unless
          otherwise stated in these terms. We may send you electronic
          communications related to our services. Where required, we’ll get your
          consent before sending you direct marketing, and we’ll make it easy
          for you to opt out.
        </p>
        <p>
          For technical support or other assistance with respect to our
          services, you can submit a request
          <a href="https://support.discord.com/hc/en-us/requests/new">here</a
          >.&nbsp;
        </p>
        <p>
          Discord Inc. is located at 444 De Haro Street #200, San Francisco, CA
          94107, USA. Discord Netherlands B.V. is located at Schiphol Boulevard
          195, 1118 BG Schiphol, Netherlands.
        </p>
      </div>
    </div>
  </main>
  <div class="footer_new">
    <div class="footer-styles w-embed">
      <style>
        .p-footer {
          color: #ffffffb3 !important;
        }
      </style>
    </div>
    <div class="container-1762">
      <div class="w-layout-grid grid-footer is-new-com">
        <div
          id="w-node-_7f02ccc2-4de0-9fe4-5350-2bcb84a209ed-42a4716b"
          class="vertical-flex mobile-left is_new"
        >
          <a href="/" class="footer-logo-link w-inline-block"
            ><img
              loading="lazy"
              src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e278299a53f5bf88615e90_Symbol.svg"
              alt="Discord Home"
          /></a>
          <div class="p-footer is_2026">Language</div>
          <div class="padding-16px"></div>
          <div
            data-delay="0"
            data-hover="false"
            data-w-id="7f02ccc2-4de0-9fe4-5350-2bcb84a209f3"
            class="dropdown-language-wr w-dropdown"
          >
            <div class="dropdown-language-btn w-dropdown-toggle">
              <div class="dropdown-language-name">English (US)</div>
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e2c5a476e29535c2465b24_Chevron%20Down.svg"
                alt=""
                class="dropdown-language-arrow"
              />
            </div>
            <nav class="dropdown-language-list-wr w-dropdown-list">
              <ul role="list" class="dropdown-list-container-wr">
                <li
                  tabindex="0"
                  data-locale="cs"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Čeština</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="da"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Dansk</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="de"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Deutsch</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="en"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">English</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="en-GB"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">English (UK)</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="es"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Español</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="es-LA"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">
                    Español (América Latina)
                  </div>
                </li>
                <li
                  tabindex="0"
                  data-locale="fr"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Français</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="hr"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Hrvatski</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="it"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Italiano</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="lt"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">lietuvių kalba</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="hu"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Magyar</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="nl"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Nederlands</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="no"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Norsk</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="pl"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Polski</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="pt-BR"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Português (Brasil)</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="ro"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Română</div>
                </li>
                <li
                  tabindex="tabindex"
                  data-locale="fi"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Suomi</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="sv"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Svenska</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="vi"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Tiếng Việt</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="tr"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Türkçe</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="el"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Ελληνικά</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="bg"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">български</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="ru"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Русский</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="uk"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">Українська</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="hi"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">हिंदी</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="th"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">ไทย</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="ko"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">한국어</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="zh-Hans"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">中文</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="zh-TW"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">中文(繁體)</div>
                </li>
                <li
                  tabindex="0"
                  data-locale="ja"
                  class="dropdown-list-container"
                >
                  <div class="dropdown-language-item">日本語</div>
                </li>
              </ul>
            </nav>
          </div>
          <div class="desctop-soc">
            <div class="p-footer hide-landscape">Social</div>
            <div class="flex-horizontal top-soc-new">
              <a
                data-track="twitter"
                href="https://twitter.com/discord"
                target="_blank"
                class="link-s w-inline-block"
                ><img
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4237b6a1c4fa714f76_x.svg"
                  alt="Twitter"
                  class="image" /></a
              ><a
                data-track="instagram"
                href="https://www.instagram.com/discord/"
                target="_blank"
                class="link-s w-inline-block"
                ><img
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe42d907d27f3dead7a0_instagram.svg"
                  alt="Instagram"
                  class="image" /></a
              ><a
                data-track="facebook"
                href="https://www.facebook.com/discord/"
                target="_blank"
                class="link-s w-inline-block"
                ><img
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4173c1df8be608c8a2_facebook.svg"
                  alt="Facebook"
                  class="image" /></a
              ><a
                data-track="youtube"
                href="https://www.youtube.com/discord"
                target="_blank"
                class="link-s w-inline-block"
                ><img
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe42d907d27f3dead7ad_youtube.svg"
                  alt="Youtube"
                  class="image" /></a
              ><a
                data-track="Tiktok"
                href="https://www.tiktok.com/@discord"
                target="_blank"
                class="link-s w-inline-block"
                ><img
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4152ae5860036dadf1_tiktok.svg"
                  alt="Tiktok"
                  class="image"
              /></a>
            </div>
          </div>
        </div>
        <div id="w-node-_7f02ccc2-4de0-9fe4-5350-2bcb84a20a65-42a4716b">
          <div class="footer-h-link show-landscape">Menu</div>
          <h3 class="desktop-only-footer-title">Product</h3>
          <div
            data-delay="0"
            data-hover="false"
            data-w-id="7f02ccc2-4de0-9fe4-5350-2bcb84a20a6a"
            class="dropdown-footer w-dropdown"
          >
            <div class="dropdown-toggle-footer is_2026 w-dropdown-toggle">
              <div>Product</div>
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e15958db56b5a91218f5e9_Chevron%20Down.svg"
                alt=""
                class="arrow-drop show-landscape"
              />
            </div>
            <nav class="dropdown-list-footer w-dropdown-list">
              <div class="padding-16px show-landscape"></div>
              <a
                data-track="download"
                href="/download"
                class="link-footer top-new-link"
                >Download</a
              ><a
                data-track="nitro"
                href="/nitro"
                class="link-footer top-new-link"
                >Nitro</a
              ><a
                data-track="status"
                href="https://discordstatus.com/"
                class="link-footer top-new-link"
                >Status</a
              ><a
                data-track="app directory"
                href="/application-directory"
                class="link-footer top-new-link"
                >App Directory</a
              ><a
                data-track="gift cards"
                href="/gift-cards"
                class="link-footer top-new-link"
                >Gift Cards</a
              >
            </nav>
          </div>
        </div>
        <div id="w-node-_7f02ccc2-4de0-9fe4-5350-2bcb84a20a79-42a4716b">
          <h3 class="desktop-only-footer-title">Company</h3>
          <div
            data-delay="0"
            data-hover="false"
            data-w-id="7f02ccc2-4de0-9fe4-5350-2bcb84a20a7c"
            class="dropdown-footer w-dropdown"
          >
            <div class="dropdown-toggle-footer is_2026 w-dropdown-toggle">
              <div>Company</div>
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e15958db56b5a91218f5e9_Chevron%20Down.svg"
                alt=""
                class="arrow-drop show-landscape"
              />
            </div>
            <nav class="dropdown-list-footer w-dropdown-list">
              <div class="padding-16px show-landscape"></div>
              <a
                data-track="about"
                href="/company"
                class="link-footer top-new-link"
                >About</a
              ><a
                data-track="jobs"
                href="/careers"
                class="link-footer top-new-link"
                >Jobs</a
              ><a
                data-track="branding"
                href="/branding"
                class="link-footer top-new-link"
                >Brand</a
              ><a
                data-track="newsroom"
                href="/newsroom"
                class="link-footer top-new-link"
                >Newsroom</a
              >
            </nav>
          </div>
        </div>
        <div id="w-node-_7f02ccc2-4de0-9fe4-5350-2bcb84a20a8b-42a4716b">
          <h3 class="desktop-only-footer-title">Resources</h3>
          <div
            data-delay="0"
            data-hover="false"
            data-w-id="7f02ccc2-4de0-9fe4-5350-2bcb84a20a8e"
            class="dropdown-footer w-dropdown"
          >
            <div class="dropdown-toggle-footer is_2026 w-dropdown-toggle">
              <div>Resources</div>
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e15958db56b5a91218f5e9_Chevron%20Down.svg"
                alt=""
                class="arrow-drop show-landscape"
              />
            </div>
            <nav class="dropdown-list-footer w-dropdown-list">
              <div class="padding-16px show-landscape"></div>
              <a
                data-track="support"
                href="https://support.discord.com/hc"
                class="link-footer top-new-link"
                >Support</a
              ><a
                data-track="safety"
                href="/safety"
                class="link-footer top-new-link"
                >Safety</a
              ><a
                data-track="blog"
                href="/blog"
                class="link-footer top-new-link"
                >Blog</a
              ><a
                data-track="creators"
                href="/creators"
                class="link-footer top-new-link"
                >Creators</a
              ><a
                data-track="community"
                href="/community"
                class="link-footer top-new-link"
                >Community</a
              ><a
                data-track="Build"
                href="/developers"
                class="link-footer top-new-link"
                >Developers</a
              ><a
                data-track="Build"
                href="/ads/quests"
                class="link-footer top-new-link"
                >Quests</a
              ><a
                data-track="store"
                href="https://discordmerch.com/evergreenfooter"
                target="_blank"
                class="link-footer top-new-link"
                >Official 3rd Party Merch</a
              ><a
                data-track="feedback"
                href="https://support.discord.com/hc/requests/new?brand_id=96508&amp;ticket_form_id=34826052965399"
                class="link-footer top-new-link"
                >Feedback</a
              >
            </nav>
          </div>
        </div>
        <div id="w-node-_7f02ccc2-4de0-9fe4-5350-2bcb84a20aa7-42a4716b">
          <h3 class="desktop-only-footer-title">Policies</h3>
          <div
            data-delay="0"
            data-hover="false"
            data-w-id="7f02ccc2-4de0-9fe4-5350-2bcb84a20aaa"
            class="dropdown-footer line-none w-dropdown"
          >
            <div class="dropdown-toggle-footer is_2026 w-dropdown-toggle">
              <div>Policies</div>
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e15958db56b5a91218f5e9_Chevron%20Down.svg"
                alt=""
                class="arrow-drop show-landscape"
              />
            </div>
            <nav class="dropdown-list-footer w-dropdown-list">
              <div class="padding-16px show-landscape"></div>
              <a
                data-track="terms"
                href="/terms"
                class="link-footer top-new-link"
                >Terms</a
              ><a
                data-track="privacy"
                href="/privacy"
                class="link-footer top-new-link"
                >Privacy</a
              ><a
                data-open-cookie-settings="true"
                href="#"
                class="link-footer top-new-link"
                >Cookie Settings</a
              ><a
                data-track="guidelines"
                href="/guidelines"
                class="link-footer top-new-link"
                >Guidelines</a
              ><a
                data-track="acknowledgement"
                href="/acknowledgements"
                class="link-footer top-new-link"
                >Acknowledgements</a
              ><a
                data-track="licenses"
                href="/licenses"
                class="link-footer top-new-link"
                >Licenses</a
              ><a
                data-track="moderation"
                href="/company-information"
                class="link-footer top-new-link"
                >Company Information</a
              >
            </nav>
          </div>
        </div>
        <div
          id="w-node-_7f02ccc2-4de0-9fe4-5350-2bcb84a20abf-42a4716b"
          class="show-soc"
        >
          <div class="p-footer is_2026">Social</div>
          <div class="flex-horizontal top-soc-new">
            <a
              data-track="twitter"
              href="https://x.com/discord"
              target="_blank"
              class="link-s w-inline-block"
              ><img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4237b6a1c4fa714f76_x.svg"
                alt="Twitter"
                class="image" /></a
            ><a
              data-track="instagram"
              href="https://www.instagram.com/discord/"
              target="_blank"
              class="link-s w-inline-block"
              ><img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe42d907d27f3dead7a0_instagram.svg"
                alt="Instagram"
                class="image" /></a
            ><a
              data-track="facebook"
              href="https://www.facebook.com/discord/"
              target="_blank"
              class="link-s w-inline-block"
              ><img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4173c1df8be608c8a2_facebook.svg"
                alt="Facebook"
                class="image" /></a
            ><a
              data-track="youtube"
              href="https://www.youtube.com/discord"
              target="_blank"
              class="link-s w-inline-block"
              ><img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe42d907d27f3dead7ad_youtube.svg"
                alt="Youtube"
                class="image" /></a
            ><a
              data-track="Tiktok"
              href="https://www.tiktok.com/@discord"
              target="_blank"
              class="link-s w-inline-block"
              ><img
                loading="lazy"
                src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4152ae5860036dadf1_tiktok.svg"
                alt="Tiktok"
                class="image"
            /></a>
          </div>
        </div>
      </div>
    </div>
    <div class="container_word">
      <img
        src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/67ac9b4644222140ae614b06_Wordmark.svg"
        loading="lazy"
        aria-label="Discord"
        alt="Discord"
        class="word"
      />
    </div>
  </div>
</body>
