import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderVNode, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, renderToString } from "vue/server-renderer";
import { resolveComponent, mergeProps, withCtx, createTextVNode, unref, toDisplayString, useSSRContext, createVNode, resolveDynamicComponent, Transition, createBlock, openBlock, computed, ref, createSSRApp } from "vue";
import { defineStore, createPinia } from "pinia";
import { useRouter, createRouter as createRouter$1, createMemoryHistory } from "vue-router";
const useCartStore = defineStore("cart", {
  state: () => ({
    items: []
  }),
  getters: {
    itemCount: (state) => state.items.reduce((count, item) => count + item.quantity, 0),
    totalPrice: (state) => {
      return state.items.reduce((total, item) => total + item.price * item.quantity, 0);
    }
  },
  actions: {
    addToCart(product) {
      const existingItem = this.items.find((item) => item.id === product.id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        this.items.push({ ...product, quantity: 1 });
      }
    },
    removeFromCart(productId) {
      this.items = this.items.filter((item) => item.id !== productId);
    },
    updateQuantity(productId, quantity) {
      const item = this.items.find((item2) => item2.id === productId);
      if (item) {
        item.quantity = quantity;
      }
    },
    clearCart() {
      this.items = [];
    }
  }
});
const productsData = [
  {
    id: 1,
    name: "Cool T-Shirt",
    price: 25,
    image: "https://picsum.photos/seed/1/400/300",
    category: "Apparel",
    reviews: [
      {
        author: "John Doe",
        rating: 5,
        text: "Great shirt, very comfortable!"
      }
    ]
  },
  {
    id: 2,
    name: "Awesome Mug",
    price: 15,
    image: "https://picsum.photos/seed/2/400/300",
    category: "Kitchen",
    reviews: []
  },
  {
    id: 3,
    name: "Stylish Cap",
    price: 20,
    image: "https://picsum.photos/seed/3/400/300",
    category: "Apparel",
    reviews: [
      {
        author: "Jane Smith",
        rating: 4,
        text: "Looks great, but a bit small."
      }
    ]
  },
  {
    id: 4,
    name: "Fancy Socks",
    price: 10,
    image: "https://picsum.photos/seed/4/400/300",
    category: "Apparel",
    reviews: []
  }
];
const useProductStore = defineStore("products", {
  state: () => ({
    products: productsData,
    searchTerm: "",
    selectedCategory: null
  }),
  getters: {
    filteredProducts: (state) => {
      let filtered = state.products;
      if (state.searchTerm) {
        return filtered.filter(
          (product) => product.name.toLowerCase().includes(state.searchTerm.toLowerCase())
        );
      }
      if (state.selectedCategory) {
        return filtered.filter(
          (product) => product.category === state.selectedCategory
        );
      }
      return filtered;
    }
  },
  actions: {
    setSearchTerm(term) {
      this.searchTerm = term;
    },
    setSelectedCategory(category) {
      this.selectedCategory = category;
    },
    addReview(productId, review) {
      const product = this.products.find((p) => p.id === productId);
      if (product) {
        product.reviews.push(review);
      }
    }
  }
});
const useUserStore = defineStore("user", {
  state: () => ({
    user: null
    // or load from localStorage
  }),
  getters: {
    isLoggedIn: (state) => !!state.user
  },
  actions: {
    login(username, password) {
      if (username === "test" && password === "password") {
        this.user = { name: "Test User", email: "test@example.com" };
        return true;
      }
      return false;
    },
    logout() {
      this.user = null;
    }
  }
});
const _sfc_main$e = {
  __name: "Navbar",
  __ssrInlineRender: true,
  setup(__props) {
    const cartStore = useCartStore();
    const productStore = useProductStore();
    const userStore = useUserStore();
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<nav${ssrRenderAttrs(mergeProps({ class: "navbar navbar-expand-lg navbar-light bg-light" }, _attrs))}><div class="container-fluid">`);
      _push(ssrRenderComponent(_component_router_link, {
        class: "navbar-brand",
        to: "/"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Nexcare`);
          } else {
            return [
              createTextVNode("Nexcare")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="collapse navbar-collapse"><ul class="navbar-nav me-auto mb-2 mb-lg-0"><li class="nav-item">`);
      _push(ssrRenderComponent(_component_router_link, {
        class: "nav-link",
        to: "/products"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Products`);
          } else {
            return [
              createTextVNode("Products")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="nav-item">`);
      _push(ssrRenderComponent(_component_router_link, {
        class: "nav-link",
        to: "/contact"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Contact`);
          } else {
            return [
              createTextVNode("Contact")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li>`);
      if (unref(userStore).isLoggedIn) {
        _push(`<li class="nav-item">`);
        _push(ssrRenderComponent(_component_router_link, {
          class: "nav-link",
          to: "/wishlist"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Wishlist`);
            } else {
              return [
                createTextVNode("Wishlist")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</ul><form class="d-flex"><input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"${ssrRenderAttr("value", unref(productStore).searchTerm)}></form>`);
      _push(ssrRenderComponent(_component_router_link, {
        to: "/cart",
        class: "btn btn-primary ms-2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Cart (${ssrInterpolate(unref(cartStore).itemCount)}) `);
          } else {
            return [
              createTextVNode(" Cart (" + toDisplayString(unref(cartStore).itemCount) + ") ", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<ul class="navbar-nav ms-auto">`);
      if (!unref(userStore).isLoggedIn) {
        _push(`<li class="nav-item">`);
        _push(ssrRenderComponent(_component_router_link, {
          class: "nav-link",
          to: "/login"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Login`);
            } else {
              return [
                createTextVNode("Login")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(userStore).isLoggedIn) {
        _push(`<li class="nav-item">`);
        _push(ssrRenderComponent(_component_router_link, {
          class: "nav-link",
          to: "/profile"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Profile`);
            } else {
              return [
                createTextVNode("Profile")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(userStore).isLoggedIn) {
        _push(`<li class="nav-item"><a class="nav-link" href="#">Logout</a></li>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</ul></div></div></nav>`);
    };
  }
};
const _sfc_setup$e = _sfc_main$e.setup;
_sfc_main$e.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Navbar.vue");
  return _sfc_setup$e ? _sfc_setup$e(props, ctx) : void 0;
};
const _sfc_main$d = {
  __name: "App",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_view = resolveComponent("router-view");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$e, null, null, _parent));
      _push(`<div class="container mt-4">`);
      _push(ssrRenderComponent(_component_router_view, null, {
        default: withCtx(({ Component }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(``);
            ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(Component), null, null), _parent2, _scopeId);
          } else {
            return [
              createVNode(Transition, {
                name: "fade",
                mode: "out-in"
              }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(Component)))
                ]),
                _: 2
              }, 1024)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><!--]-->`);
    };
  }
};
const _sfc_setup$d = _sfc_main$d.setup;
_sfc_main$d.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/App.vue");
  return _sfc_setup$d ? _sfc_setup$d(props, ctx) : void 0;
};
const _sfc_main$c = {
  __name: "ProductCard",
  __ssrInlineRender: true,
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(ssrRenderComponent(_component_router_link, mergeProps({
        to: { name: "ProductDetails", params: { id: __props.product.id } },
        class: "text-decoration-none text-dark"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="card h-100"${_scopeId}><img${ssrRenderAttr("src", __props.product.image)} class="card-img-top"${ssrRenderAttr("alt", __props.product.name)}${_scopeId}><div class="card-body"${_scopeId}><h5 class="card-title"${_scopeId}>${ssrInterpolate(__props.product.name)}</h5><p class="card-text"${_scopeId}>$${ssrInterpolate(__props.product.price)}</p></div></div>`);
          } else {
            return [
              createVNode("div", { class: "card h-100" }, [
                createVNode("img", {
                  src: __props.product.image,
                  class: "card-img-top",
                  alt: __props.product.name
                }, null, 8, ["src", "alt"]),
                createVNode("div", { class: "card-body" }, [
                  createVNode("h5", { class: "card-title" }, toDisplayString(__props.product.name), 1),
                  createVNode("p", { class: "card-text" }, "$" + toDisplayString(__props.product.price), 1)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$c = _sfc_main$c.setup;
_sfc_main$c.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ProductCard.vue");
  return _sfc_setup$c ? _sfc_setup$c(props, ctx) : void 0;
};
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$b = {
  __name: "Home",
  __ssrInlineRender: true,
  setup(__props) {
    const productStore = useProductStore();
    const featuredProducts = computed(() => {
      return productStore.products.slice(0, 3);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-b7d2e347><div class="hero text-center py-5" data-v-b7d2e347><h1 class="display-4" data-v-b7d2e347>Welcome to Nexcare</h1><p class="lead" data-v-b7d2e347>Your one-stop shop for everything cool.</p></div><div class="container mt-5" data-v-b7d2e347><h2 data-v-b7d2e347>Featured Products</h2><div class="row" data-v-b7d2e347><!--[-->`);
      ssrRenderList(featuredProducts.value, (product) => {
        _push(`<div class="col-md-4 mb-4" data-v-b7d2e347>`);
        _push(ssrRenderComponent(_sfc_main$c, { product }, null, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
};
const _sfc_setup$b = _sfc_main$b.setup;
_sfc_main$b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Home.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
const Home = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-b7d2e347"]]);
const _sfc_main$a = {
  __name: "CategoryNav",
  __ssrInlineRender: true,
  setup(__props) {
    const productStore = useProductStore();
    const categories = computed(() => {
      const categories2 = productStore.products.map((p) => p.category);
      return [...new Set(categories2)];
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "list-group" }, _attrs))}><button type="button" class="${ssrRenderClass([{ active: !unref(productStore).selectedCategory }, "list-group-item list-group-item-action"])}"> All Categories </button><!--[-->`);
      ssrRenderList(categories.value, (category) => {
        _push(`<button type="button" class="${ssrRenderClass([{ active: category === unref(productStore).selectedCategory }, "list-group-item list-group-item-action"])}">${ssrInterpolate(category)}</button>`);
      });
      _push(`<!--]--></div>`);
    };
  }
};
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/CategoryNav.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const _sfc_main$9 = {
  __name: "ProductList",
  __ssrInlineRender: true,
  setup(__props) {
    const productStore = useProductStore();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Products</h1><div class="row"><div class="col-md-3">`);
      _push(ssrRenderComponent(_sfc_main$a, null, null, _parent));
      _push(`</div><div class="col-md-9"><div class="row"><!--[-->`);
      ssrRenderList(unref(productStore).filteredProducts, (product) => {
        _push(`<div class="col-md-4 mb-4">`);
        _push(ssrRenderComponent(_sfc_main$c, { product }, null, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div></div></div></div>`);
    };
  }
};
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ProductList.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const _sfc_main$8 = {
  __name: "ShoppingCart",
  __ssrInlineRender: true,
  setup(__props) {
    const cartStore = useCartStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Shopping Cart</h1>`);
      if (unref(cartStore).items.length === 0) {
        _push(`<div><p>Your cart is empty.</p></div>`);
      } else {
        _push(`<div><ul class="list-group"><!--[-->`);
        ssrRenderList(unref(cartStore).items, (item) => {
          _push(`<li class="list-group-item"><div class="d-flex justify-content-between align-items-center"><div><h5>${ssrInterpolate(item.name)}</h5><p>$${ssrInterpolate(item.price)}</p></div><div class="d-flex align-items-center"><button class="btn btn-sm btn-secondary me-2">-</button><span>${ssrInterpolate(item.quantity)}</span><button class="btn btn-sm btn-secondary ms-2">+</button><button class="btn btn-danger ms-4">Remove</button></div></div></li>`);
        });
        _push(`<!--]--></ul><div class="mt-3 d-flex justify-content-between align-items-center"><h4>Total: $${ssrInterpolate(unref(cartStore).totalPrice)}</h4>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/checkout",
          class: "btn btn-success"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Checkout`);
            } else {
              return [
                createTextVNode("Checkout")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ShoppingCart.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const useWishlistStore = defineStore("wishlist", {
  state: () => ({
    items: []
  }),
  actions: {
    addToWishlist(product) {
      if (!this.items.find((item) => item.id === product.id)) {
        this.items.push(product);
      }
    },
    removeFromWishlist(productId) {
      this.items = this.items.filter((item) => item.id !== productId);
    }
  }
});
const _sfc_main$7 = {
  __name: "ProductReviews",
  __ssrInlineRender: true,
  props: {
    reviews: {
      type: Array,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-5" }, _attrs))}><h3>Customer Reviews</h3>`);
      if (__props.reviews.length === 0) {
        _push(`<div><p>No reviews yet.</p></div>`);
      } else {
        _push(`<div><!--[-->`);
        ssrRenderList(__props.reviews, (review) => {
          _push(`<div class="card mb-3"><div class="card-body"><h5 class="card-title">${ssrInterpolate(review.author)}</h5><p class="card-text">${ssrInterpolate(review.text)}</p><p class="card-text"><small class="text-muted">Rating: ${ssrInterpolate(review.rating)}/5</small></p></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ProductReviews.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const _sfc_main$6 = {
  __name: "ReviewForm",
  __ssrInlineRender: true,
  props: {
    productId: {
      type: Number,
      required: true
    }
  },
  setup(__props) {
    useProductStore();
    const review = ref({
      author: "",
      rating: 5,
      text: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-5" }, _attrs))}><h3>Leave a Review</h3><form><div class="mb-3"><label for="author" class="form-label">Your Name</label><input type="text" class="form-control" id="author"${ssrRenderAttr("value", review.value.author)} required></div><div class="mb-3"><label for="rating" class="form-label">Rating</label><select class="form-select" id="rating" required><option${ssrIncludeBooleanAttr(Array.isArray(review.value.rating) ? ssrLooseContain(review.value.rating, null) : ssrLooseEqual(review.value.rating, null)) ? " selected" : ""}>5</option><option${ssrIncludeBooleanAttr(Array.isArray(review.value.rating) ? ssrLooseContain(review.value.rating, null) : ssrLooseEqual(review.value.rating, null)) ? " selected" : ""}>4</option><option${ssrIncludeBooleanAttr(Array.isArray(review.value.rating) ? ssrLooseContain(review.value.rating, null) : ssrLooseEqual(review.value.rating, null)) ? " selected" : ""}>3</option><option${ssrIncludeBooleanAttr(Array.isArray(review.value.rating) ? ssrLooseContain(review.value.rating, null) : ssrLooseEqual(review.value.rating, null)) ? " selected" : ""}>2</option><option${ssrIncludeBooleanAttr(Array.isArray(review.value.rating) ? ssrLooseContain(review.value.rating, null) : ssrLooseEqual(review.value.rating, null)) ? " selected" : ""}>1</option></select></div><div class="mb-3"><label for="text" class="form-label">Review</label><textarea class="form-control" id="text" rows="3" required>${ssrInterpolate(review.value.text)}</textarea></div><button type="submit" class="btn btn-primary">Submit Review</button></form></div>`);
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ReviewForm.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const _sfc_main$5 = {
  __name: "ProductDetails",
  __ssrInlineRender: true,
  props: {
    id: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    const productStore = useProductStore();
    useCartStore();
    useWishlistStore();
    const product = computed(() => {
      return productStore.products.find((p) => p.id === parseInt(props.id));
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (product.value) {
        _push(`<div${ssrRenderAttrs(_attrs)}><div class="row"><div class="col-md-6"><img${ssrRenderAttr("src", product.value.image)} class="img-fluid"${ssrRenderAttr("alt", product.value.name)}></div><div class="col-md-6"><h1>${ssrInterpolate(product.value.name)}</h1><p class="lead">A detailed description of the product will go here. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><h3>$${ssrInterpolate(product.value.price)}</h3><button class="btn btn-primary">Add to Cart</button><button class="btn btn-outline-primary ms-2">Add to Wishlist</button></div></div>`);
        _push(ssrRenderComponent(_sfc_main$7, {
          reviews: product.value.reviews
        }, null, _parent));
        _push(ssrRenderComponent(_sfc_main$6, {
          productId: product.value.id
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div${ssrRenderAttrs(_attrs)}><p>Product not found.</p></div>`);
      }
    };
  }
};
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ProductDetails.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = {
  __name: "Login",
  __ssrInlineRender: true,
  setup(__props) {
    const username = ref("");
    const password = ref("");
    const error = ref(null);
    useRouter();
    useUserStore();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row justify-content-center" }, _attrs))}><div class="col-md-6"><h1>Login</h1><form><div class="mb-3"><label for="username" class="form-label">Username</label><input type="text" class="form-control" id="username"${ssrRenderAttr("value", username.value)}></div><div class="mb-3"><label for="password" class="form-label">Password</label><input type="password" class="form-control" id="password"${ssrRenderAttr("value", password.value)}></div>`);
      if (error.value) {
        _push(`<p class="text-danger">${ssrInterpolate(error.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="submit" class="btn btn-primary">Login</button></form><p class="mt-3">Hint: Use \`test\` and \`password\` to log in.</p></div></div>`);
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Login.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = {
  __name: "Profile",
  __ssrInlineRender: true,
  setup(__props) {
    const userStore = useUserStore();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Profile</h1>`);
      if (unref(userStore).isLoggedIn) {
        _push(`<div><p><strong>Name:</strong> ${ssrInterpolate(unref(userStore).user.name)}</p><p><strong>Email:</strong> ${ssrInterpolate(unref(userStore).user.email)}</p></div>`);
      } else {
        _push(`<div><p>You are not logged in.</p></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Profile.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = {
  __name: "Checkout",
  __ssrInlineRender: true,
  setup(__props) {
    const shipping = ref({
      name: "",
      address: ""
    });
    const cartStore = useCartStore();
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Checkout</h1>`);
      if (!unref(cartStore).items.length) {
        _push(`<div><p>Your cart is empty. Nothing to check out.</p></div>`);
      } else {
        _push(`<div><div class="row"><div class="col-md-8"><h3>Shipping Information</h3><form><div class="mb-3"><label for="name" class="form-label">Full Name</label><input type="text" class="form-control" id="name"${ssrRenderAttr("value", shipping.value.name)} required></div><div class="mb-3"><label for="address" class="form-label">Address</label><input type="text" class="form-control" id="address"${ssrRenderAttr("value", shipping.value.address)} required></div><button type="submit" class="btn btn-primary">Place Order</button></form></div><div class="col-md-4"><h3>Order Summary</h3><ul class="list-group mb-3"><!--[-->`);
        ssrRenderList(unref(cartStore).items, (item) => {
          _push(`<li class="list-group-item d-flex justify-content-between"><span>${ssrInterpolate(item.name)} (x${ssrInterpolate(item.quantity)})</span><strong>$${ssrInterpolate(item.price * item.quantity)}</strong></li>`);
        });
        _push(`<!--]--><li class="list-group-item d-flex justify-content-between"><span>Total (USD)</span><strong>$${ssrInterpolate(unref(cartStore).totalPrice)}</strong></li></ul></div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Checkout.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {
  __name: "Wishlist",
  __ssrInlineRender: true,
  setup(__props) {
    const wishlistStore = useWishlistStore();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>My Wishlist</h1>`);
      if (unref(wishlistStore).items.length === 0) {
        _push(`<div><p>Your wishlist is empty.</p></div>`);
      } else {
        _push(`<div><div class="row"><!--[-->`);
        ssrRenderList(unref(wishlistStore).items, (item) => {
          _push(`<div class="col-md-4 mb-4"><div class="card h-100"><img${ssrRenderAttr("src", item.image)} class="card-img-top"${ssrRenderAttr("alt", item.name)}><div class="card-body"><h5 class="card-title">${ssrInterpolate(item.name)}</h5><p class="card-text">$${ssrInterpolate(item.price)}</p><button class="btn btn-danger">Remove</button></div></div></div>`);
        });
        _push(`<!--]--></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Wishlist.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "Contact",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Contact Us</h1><div class="row"><div class="col-md-6"><h3>Get in Touch</h3><form><div class="mb-3"><label for="name" class="form-label">Name</label><input type="text" class="form-control" id="name"></div><div class="mb-3"><label for="email" class="form-label">Email</label><input type="email" class="form-control" id="email"></div><div class="mb-3"><label for="message" class="form-label">Message</label><textarea class="form-control" id="message" rows="5"></textarea></div><button type="submit" class="btn btn-primary">Send Message</button></form></div><div class="col-md-6"><h3>Our Location</h3><p>123 Nexcare Street</p><p>Vueville, VUE 12345</p><p><strong>Email:</strong> contact@nexcare.com</p><p><strong>Phone:</strong> (123) 456-7890</p></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const routes = [
  {
    path: "/",
    name: "Home",
    component: Home
  },
  {
    path: "/products",
    name: "ProductList",
    component: _sfc_main$9
  },
  {
    path: "/cart",
    name: "ShoppingCart",
    component: _sfc_main$8
  },
  {
    path: "/product/:id",
    name: "ProductDetails",
    component: _sfc_main$5,
    props: true
  },
  {
    path: "/login",
    name: "Login",
    component: _sfc_main$4
  },
  {
    path: "/profile",
    name: "Profile",
    component: _sfc_main$3,
    meta: { requiresAuth: true }
  },
  {
    path: "/checkout",
    name: "Checkout",
    component: _sfc_main$2,
    meta: { requiresAuth: true }
  },
  {
    path: "/wishlist",
    name: "Wishlist",
    component: _sfc_main$1,
    meta: { requiresAuth: true }
  },
  {
    path: "/contact",
    name: "Contact",
    component: _sfc_main
  }
];
function createRouter() {
  const router = createRouter$1({
    // use appropriate history implementation for server/client
    // import.meta.env.SSR is injected by Vite.
    history: createMemoryHistory(),
    routes
  });
  return router;
}
function createApp() {
  const app = createSSRApp(_sfc_main$d);
  const pinia = createPinia();
  app.use(pinia);
  const router = createRouter();
  app.use(router);
  return { app, router, pinia };
}
async function render(url, manifest) {
  const { app, router } = createApp();
  await router.push(url);
  await router.isReady();
  const ctx = {};
  const html = await renderToString(app, ctx);
  const preloadLinks = renderPreloadLinks(ctx.modules, manifest);
  return [html, preloadLinks];
}
function renderPreloadLinks(modules, manifest) {
  let links = "";
  const seen = /* @__PURE__ */ new Set();
  modules.forEach((id) => {
    const files = manifest[id];
    if (files) {
      files.forEach((file) => {
        if (!seen.has(file)) {
          seen.add(file);
          links += renderPreloadLink(file);
        }
      });
    }
  });
  return links;
}
function renderPreloadLink(file) {
  if (file.endsWith(".js")) {
    return `<link rel="modulepreload" crossorigin href="${file}">`;
  } else if (file.endsWith(".css")) {
    return `<link rel="stylesheet" href="${file}">`;
  } else if (file.endsWith(".woff")) {
    return ` <link rel="preload" href="${file}" as="font" type="font/woff" crossorigin>`;
  } else if (file.endsWith(".woff2")) {
    return ` <link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin>`;
  } else if (file.endsWith(".gif")) {
    return ` <link rel="preload" href="${file}" as="image" type="image/gif">`;
  } else if (file.endsWith(".jpg") || file.endsWith(".jpeg")) {
    return ` <link rel="preload" href="${file}" as="image" type="image/jpeg">`;
  } else if (file.endsWith(".png")) {
    return ` <link rel="preload" href="${file}" as="image" type="image/png">`;
  } else {
    return "";
  }
}
export {
  render
};
