// admin.js - shared by admin and superadmin pages
(function () {
  function getLS(key, init) {
    const v = localStorage.getItem(key);
    if (v) return JSON.parse(v);
    if (init !== undefined) {
      localStorage.setItem(key, JSON.stringify(init));
      return init;
    }
    return [];
  }

  // ensure sample data exists
  const sampleCustomers = [
    { id: 1, name: "Rahul Sharma", email: "rahul@example.com" },
    { id: 2, name: "Priya Singh", email: "priya@example.com" },
  ];
  const sampleOrders = [
    { id: 101, customer: "Rahul Sharma", total: 299, date: "2025-12-01" },
    { id: 102, customer: "Priya Singh", total: 499, date: "2025-12-03" },
  ];
  const sampleProducts = [
    { id: 201, title: "Wireless Earbuds", price: 799 },
    { id: 202, title: "Protein Bars Pack", price: 299 },
  ];

  const customers = getLS("customers", sampleCustomers);
  const orders = getLS("orders", sampleOrders);
  const products = getLS("products", sampleProducts);
  const admins = getLS("admins", [
    { name: "Site Admin", email: "admin@example.com" },
  ]);

  function save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function requireAdmin() {
    const cu = localStorage.getItem("currentUser");
    if (!cu) {
      location.href = "signin.html";
      return null;
    }
    const user = JSON.parse(cu);
    if (!(user.role === "admin" || user.role === "superadmin")) {
      location.href = "signin.html";
      return null;
    }
    return user;
  }

  // render tables
  function renderTable(containerId, data, columns, key) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!data || data.length === 0) {
      container.innerHTML = '<div class="empty-state">No records found.</div>';
      return;
    }
    let html = '<div class="table-shell"><table class="premium-table">';
    html +=
      "<thead><tr>" +
      columns.map((c) => `<th>${c.label}</th>`).join("") +
      "<th>Actions</th></tr></thead>";
    html +=
      "<tbody>" +
      data
        .map((row, idx) => {
          const cells = columns
            .map((c) => {
              const value = row[c.key] !== undefined ? row[c.key] : "-";
              return `<td>${value}</td>`;
            })
            .join("");
          return `<tr>${cells}<td><button data-idx="${idx}" data-key="${key}" class="edit-btn">Edit</button> <button data-idx="${idx}" data-key="${key}" class="remove-btn">Remove</button></td></tr>`;
        })
        .join("") +
      "</tbody>";
    html += "</table></div>";
    container.innerHTML = html;
  }

  function resetForm(formId, submitLabel) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.reset();
    const hidden = form.querySelector('input[type="hidden"]');
    if (hidden) hidden.value = "";
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.textContent = submitLabel;
  }

  function setFormEdit(formId, id, values, submitLabel) {
    const form = document.getElementById(formId);
    if (!form) return;
    const hidden = form.querySelector('input[type="hidden"]');
    if (hidden) hidden.value = id;
    Object.entries(values).forEach(([key, value]) => {
      const input = form.querySelector(`#${key}`);
      if (input) input.value = value;
    });
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.textContent = submitLabel;
  }

  function wireActionButtons() {
    document.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        const key = btn.getAttribute("data-key");
        if (key === "customers") {
          customers.splice(idx, 1);
          save("customers", customers);
          renderAll();
        }
        if (key === "orders") {
          orders.splice(idx, 1);
          save("orders", orders);
          renderAll();
        }
        if (key === "products") {
          products.splice(idx, 1);
          save("products", products);
          renderAll();
        }
        if (key === "admins") {
          admins.splice(idx, 1);
          save("admins", admins);
          renderAdmins();
        }
      });
    });

    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        const key = btn.getAttribute("data-key");
        if (key === "customers") {
          const item = customers[idx];
          if (item) {
            setFormEdit(
              "customerForm",
              item.id,
              {
                customerName: item.name || "",
                customerEmail: item.email || "",
              },
              "Update Customer",
            );
          }
        }
        if (key === "orders") {
          const item = orders[idx];
          if (item) {
            setFormEdit(
              "orderForm",
              item.id,
              {
                orderCustomer: item.customer || "",
                orderTotal: item.total || "",
                orderDate: item.date || "",
              },
              "Update Order",
            );
          }
        }
        if (key === "products") {
          const item = products[idx];
          if (item) {
            setFormEdit(
              "productForm",
              item.id,
              {
                productTitle: item.title || "",
                productPrice: item.price || "",
              },
              "Update Product",
            );
          }
        }
      });
    });
  }

  function renderAll() {
    renderTable(
      "customers",
      customers,
      [
        { label: "ID", key: "id" },
        { label: "Name", key: "name" },
        { label: "Email", key: "email" },
      ],
      "customers",
    );
    renderTable(
      "orders",
      orders,
      [
        { label: "ID", key: "id" },
        { label: "Customer", key: "customer" },
        { label: "Total", key: "total" },
        { label: "Date", key: "date" },
      ],
      "orders",
    );
    renderTable(
      "products",
      products,
      [
        { label: "ID", key: "id" },
        { label: "Title", key: "title" },
        { label: "Price", key: "price" },
      ],
      "products",
    );
    wireActionButtons();
    // update stat counters if present
    const sc = document.getElementById("statCustomers");
    if (sc) sc.textContent = customers.length;
    const so = document.getElementById("statOrders");
    if (so) so.textContent = orders.length;
    const sp = document.getElementById("statProducts");
    if (sp) sp.textContent = products.length;
  }

  function createId(items) {
    return items && items.length
      ? Math.max(...items.map((item) => Number(item.id) || 0)) + 1
      : 1;
  }

  function renderAdmins() {
    const container = document.getElementById("adminsList");
    if (!container) return;
    if (!admins || admins.length === 0) {
      container.innerHTML =
        '<div class="empty-state">No admins configured.</div>';
      return;
    }
    let html = '<div class="table-shell"><table class="premium-table">';
    html +=
      "<thead><tr><th>Name</th><th>Email</th><th>Actions</th></tr></thead>";
    html +=
      "<tbody>" +
      admins
        .map(
          (a, idx) =>
            `<tr><td>${a.name}</td><td>${a.email}</td><td><button data-idx="${idx}" data-key="admins" class="remove-btn">Remove</button></td></tr>`,
        )
        .join("") +
      "</tbody></table></div>";
    container.innerHTML = html;
    wireActionButtons();
    const sa = document.getElementById("statAdmins");
    if (sa) sa.textContent = admins.length;
  }

  // if page requires admin, enforce
  if (document.body) {
    // if this script is loaded on admin/superadmin pages
    if (
      document.getElementById("customers") ||
      document.getElementById("orders") ||
      document.getElementById("products")
    ) {
      const user = requireAdmin();
      if (!user) return;

      const customerForm = document.getElementById("customerForm");
      if (customerForm) {
        customerForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const name = document.getElementById("customerName").value.trim();
          const email = document.getElementById("customerEmail").value.trim();
          const editId = Number(
            document.getElementById("customerEditId").value,
          );

          if (!name || !email) return;

          if (editId) {
            const item = customers.find((entry) => entry.id === editId);
            if (item) {
              item.name = name;
              item.email = email;
            }
          } else {
            customers.push({ id: createId(customers), name, email });
          }

          save("customers", customers);
          renderAll();
          resetForm("customerForm", "Add Customer");
        });
      }

      const cancelCustomerEdit = document.getElementById("cancelCustomerEdit");
      if (cancelCustomerEdit) {
        cancelCustomerEdit.addEventListener("click", () =>
          resetForm("customerForm", "Add Customer"),
        );
      }

      const orderForm = document.getElementById("orderForm");
      if (orderForm) {
        orderForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const customer = document
            .getElementById("orderCustomer")
            .value.trim();
          const total = Number(document.getElementById("orderTotal").value);
          const date = document.getElementById("orderDate").value;
          const editId = Number(document.getElementById("orderEditId").value);

          if (!customer || !date || Number.isNaN(total)) return;

          if (editId) {
            const item = orders.find((entry) => entry.id === editId);
            if (item) {
              item.customer = customer;
              item.total = total;
              item.date = date;
            }
          } else {
            orders.push({ id: createId(orders), customer, total, date });
          }

          save("orders", orders);
          renderAll();
          resetForm("orderForm", "Add Order");
        });
      }

      const cancelOrderEdit = document.getElementById("cancelOrderEdit");
      if (cancelOrderEdit) {
        cancelOrderEdit.addEventListener("click", () =>
          resetForm("orderForm", "Add Order"),
        );
      }

      const productForm = document.getElementById("productForm");
      if (productForm) {
        productForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const title = document.getElementById("productTitle").value.trim();
          const price = Number(document.getElementById("productPrice").value);
          const editId = Number(document.getElementById("productEditId").value);

          if (!title || Number.isNaN(price)) return;

          if (editId) {
            const item = products.find((entry) => entry.id === editId);
            if (item) {
              item.title = title;
              item.price = price;
            }
          } else {
            products.push({ id: createId(products), title, price });
          }

          save("products", products);
          renderAll();
          resetForm("productForm", "Add Product");
        });
      }

      const cancelProductEdit = document.getElementById("cancelProductEdit");
      if (cancelProductEdit) {
        cancelProductEdit.addEventListener("click", () =>
          resetForm("productForm", "Add Product"),
        );
      }

      renderAll();
    }

    if (document.getElementById("adminsList")) {
      const user = requireAdmin();
      if (!user) return;
      renderAdmins();
      const form = document.getElementById("addAdminForm");
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          const name = document.getElementById("adminName").value.trim();
          const email = document.getElementById("adminEmail").value.trim();
          admins.push({ name, email });
          save("admins", admins);
          renderAdmins();
          form.reset();
        });
      }
    }
    // initialize tab behavior if sidebar exists
    function showTab(tab) {
      // hide all section-* elements
      document
        .querySelectorAll('[id^="section-"]')
        .forEach((el) => (el.style.display = "none"));
      const sel = document.getElementById("section-" + tab);
      if (sel) sel.style.display = "";
      // update active class on tabs
      document
        .querySelectorAll(".tab-item")
        .forEach((t) =>
          t.classList.toggle("active", t.getAttribute("data-tab") === tab),
        );
    }

    function initTabs() {
      const tabs = document.querySelectorAll(".tab-item");
      if (!tabs || tabs.length === 0) return;
      tabs.forEach((t) =>
        t.addEventListener("click", () => showTab(t.getAttribute("data-tab"))),
      );
      showTab(tabs[0].getAttribute("data-tab"));
    }

    // small delay to ensure DOM sections exist
    setTimeout(function () {
      initTabs();
    }, 50);
  }
})();
