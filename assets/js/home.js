/* =============================================================
   STYLEMIX — assets/js/home.js
   Homepage logic: outfits data, filter, slider, hero reveal
   ============================================================= */

'use strict';

/* ── Outfits Data ─────────────────────────────────────────── */
const OUTFITS = [
  {
    "id": "men-01",
    "title": "Sơ mi đen và gile xám",
    "name": "Sơ mi đen và gile xám",
    "audience": "men",
    "styleIds": [
      "work",
      "presentation",
      "school"
    ],
    "occasions": [
      "work",
      "presentation",
      "school"
    ],
    "image": "./assets/photos/men-01.jpg",
    "img": "./assets/photos/men-01.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "vest-gray"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 0,
    "tag": "Công sở · Thuyết trình/phỏng vấn · Đi học",
    "color": [
      "black",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi đen",
      "Áo gile xám",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-02",
    "title": "Áo cổ kéo nâu và quần be",
    "name": "Áo cổ kéo nâu và quần be",
    "audience": "men",
    "styleIds": [
      "school",
      "social"
    ],
    "occasions": [
      "school",
      "social"
    ],
    "image": "./assets/photos/men-02.jpg",
    "img": "./assets/photos/men-02.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "knit-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top-layer",
        "acceptedItemIds": [
          "inner-white"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 1,
    "tag": "Đi học · Đi chơi",
    "color": [
      "brown",
      "white",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo dệt kim nâu",
      "Áo mặc trong trắng",
      "Quần dài be"
    ]
  },
  {
    "id": "men-03",
    "title": "Sơ mi navy và quần xám",
    "name": "Sơ mi navy và quần xám",
    "audience": "men",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/men-03.jpg",
    "img": "./assets/photos/men-03.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-navy"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 2,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "navy",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi navy",
      "Quần dài xám"
    ]
  },
  {
    "id": "men-04",
    "title": "Áo khoác nâu cùng quần đen",
    "name": "Áo khoác nâu cùng quần đen",
    "audience": "men",
    "styleIds": [
      "street",
      "social",
      "school"
    ],
    "occasions": [
      "street",
      "social",
      "school"
    ],
    "image": "./assets/photos/men-04.jpg",
    "img": "./assets/photos/men-04.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "jacket-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-gray"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 3,
    "tag": "Dạo phố · Đi chơi · Đi học",
    "color": [
      "brown",
      "gray",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo khoác nâu",
      "Áo thun xám",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-05",
    "title": "Áo cổ kéo đỏ rượu và quần kem",
    "name": "Áo cổ kéo đỏ rượu và quần kem",
    "audience": "men",
    "styleIds": [
      "school",
      "social",
      "work"
    ],
    "occasions": [
      "school",
      "social",
      "work"
    ],
    "image": "./assets/photos/men-05.jpg",
    "img": "./assets/photos/men-05.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "longsleeve-burgundy"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-cream"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 4,
    "tag": "Đi học · Đi chơi · Công sở",
    "color": [
      "burgundy",
      "cream"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo dài tay đỏ rượu",
      "Quần dài kem"
    ]
  },
  {
    "id": "men-06",
    "title": "Áo khoác nâu và quần be",
    "name": "Áo khoác nâu và quần be",
    "audience": "men",
    "styleIds": [
      "work",
      "social"
    ],
    "occasions": [
      "work",
      "social"
    ],
    "image": "./assets/photos/men-06.jpg",
    "img": "./assets/photos/men-06.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "jacket-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 5,
    "tag": "Công sở · Đi chơi",
    "color": [
      "brown",
      "black",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo khoác nâu",
      "Áo sơ mi đen",
      "Quần dài be"
    ]
  },
  {
    "id": "men-07",
    "title": "Sơ mi đen và quần xám",
    "name": "Sơ mi đen và quần xám",
    "audience": "men",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/men-07.jpg",
    "img": "./assets/photos/men-07.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 6,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "black",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi đen",
      "Quần dài xám"
    ]
  },
  {
    "id": "men-08",
    "title": "Áo dài tay trắng và quần đen",
    "name": "Áo dài tay trắng và quần đen",
    "audience": "men",
    "styleIds": [
      "school",
      "social",
      "street"
    ],
    "occasions": [
      "school",
      "social",
      "street"
    ],
    "image": "./assets/photos/men-08.jpg",
    "img": "./assets/photos/men-08.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "longsleeve-white"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 7,
    "tag": "Đi học · Đi chơi · Dạo phố",
    "color": [
      "white",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo dài tay trắng",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-09",
    "title": "Áo rộng xám và quần kẻ",
    "name": "Áo rộng xám và quần kẻ",
    "audience": "men",
    "styleIds": [
      "street",
      "social",
      "school"
    ],
    "occasions": [
      "street",
      "social",
      "school"
    ],
    "image": "./assets/photos/men-09.jpg",
    "img": "./assets/photos/men-09.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "longsleeve-gray"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "plaidpants-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 8,
    "tag": "Dạo phố · Đi chơi · Đi học",
    "color": [
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo dài tay xám",
      "Quần dài kẻ xám"
    ]
  },
  {
    "id": "men-10",
    "title": "Phối đen đơn sắc",
    "name": "Phối đen đơn sắc",
    "audience": "men",
    "styleIds": [
      "street",
      "social"
    ],
    "occasions": [
      "street",
      "social"
    ],
    "image": "./assets/photos/men-10.jpg",
    "img": "./assets/photos/men-10.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "knit-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 9,
    "tag": "Dạo phố · Đi chơi",
    "color": [
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo dệt kim đen",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-11",
    "title": "Sơ mi xám và quần đen",
    "name": "Sơ mi xám và quần đen",
    "audience": "men",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/men-11.jpg",
    "img": "./assets/photos/men-11.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-gray"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 10,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "gray",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi xám",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-12",
    "title": "Áo trắng và quần đen tối giản",
    "name": "Áo trắng và quần đen tối giản",
    "audience": "men",
    "styleIds": [
      "school",
      "work",
      "social"
    ],
    "occasions": [
      "school",
      "work",
      "social"
    ],
    "image": "./assets/photos/men-12.jpg",
    "img": "./assets/photos/men-12.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "knit-white"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 11,
    "tag": "Đi học · Công sở · Đi chơi",
    "color": [
      "white",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo dệt kim trắng",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-13",
    "title": "Blazer đen và sơ mi trắng",
    "name": "Blazer đen và sơ mi trắng",
    "audience": "men",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/men-13.jpg",
    "img": "./assets/photos/men-13.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-white"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 12,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "black",
      "white",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer đen",
      "Áo sơ mi trắng",
      "Quần dài xám"
    ]
  },
  {
    "id": "men-14",
    "title": "Sơ mi nâu, gile be và quần trắng",
    "name": "Sơ mi nâu, gile be và quần trắng",
    "audience": "men",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/men-14.jpg",
    "img": "./assets/photos/men-14.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "vest-beige"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-white"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 13,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "brown",
      "beige",
      "white"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi nâu",
      "Áo gile be",
      "Quần dài trắng"
    ]
  },
  {
    "id": "men-15",
    "title": "Sơ mi navy và quần be",
    "name": "Sơ mi navy và quần be",
    "audience": "men",
    "styleIds": [
      "work",
      "presentation",
      "social"
    ],
    "occasions": [
      "work",
      "presentation",
      "social"
    ],
    "image": "./assets/photos/men-15.jpg",
    "img": "./assets/photos/men-15.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-navy"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 14,
    "tag": "Công sở · Thuyết trình/phỏng vấn · Đi chơi",
    "color": [
      "navy",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi navy",
      "Quần dài be"
    ]
  },
  {
    "id": "men-16",
    "title": "Áo khoác nâu và quần xanh rêu",
    "name": "Áo khoác nâu và quần xanh rêu",
    "audience": "men",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/men-16.jpg",
    "img": "./assets/photos/men-16.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "coat-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-beige"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-green"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 15,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "brown",
      "beige",
      "green"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo khoác dài nâu",
      "Áo sơ mi be",
      "Quần dài xanh rêu"
    ]
  },
  {
    "id": "men-17",
    "title": "Polo kem và quần đen",
    "name": "Polo kem và quần đen",
    "audience": "men",
    "styleIds": [
      "school",
      "social"
    ],
    "occasions": [
      "school",
      "social"
    ],
    "image": "./assets/photos/men-17.jpg",
    "img": "./assets/photos/men-17.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "polo-cream"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 16,
    "tag": "Đi học · Đi chơi",
    "color": [
      "cream",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo polo kem",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-18",
    "title": "Cardigan xanh nhạt và sơ mi họa tiết",
    "name": "Cardigan xanh nhạt và sơ mi họa tiết",
    "audience": "men",
    "styleIds": [
      "school",
      "social"
    ],
    "occasions": [
      "school",
      "social"
    ],
    "image": "./assets/photos/men-18.jpg",
    "img": "./assets/photos/men-18.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "cardigan-blue"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "patternshirt-white"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 17,
    "tag": "Đi học · Đi chơi",
    "color": [
      "blue",
      "white",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo cardigan xanh dương",
      "Áo sơ mi họa tiết trắng",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-19",
    "title": "Áo thun đen và quần xám rộng",
    "name": "Áo thun đen và quần xám rộng",
    "audience": "men",
    "styleIds": [
      "school",
      "street",
      "social"
    ],
    "occasions": [
      "school",
      "street",
      "social"
    ],
    "image": "./assets/photos/men-19.jpg",
    "img": "./assets/photos/men-19.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 18,
    "tag": "Đi học · Dạo phố · Đi chơi",
    "color": [
      "black",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo thun đen",
      "Quần dài xám"
    ]
  },
  {
    "id": "men-20",
    "title": "Sơ mi navy và quần kem",
    "name": "Sơ mi navy và quần kem",
    "audience": "men",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/men-20.jpg",
    "img": "./assets/photos/men-20.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-navy"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-cream"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 19,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "navy",
      "cream"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi navy",
      "Quần dài kem"
    ]
  },
  {
    "id": "men-21",
    "title": "Blazer đen cùng áo xanh rêu",
    "name": "Blazer đen cùng áo xanh rêu",
    "audience": "men",
    "styleIds": [
      "street",
      "social"
    ],
    "occasions": [
      "street",
      "social"
    ],
    "image": "./assets/photos/men-21.jpg",
    "img": "./assets/photos/men-21.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-green"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "jeans-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 20,
    "tag": "Dạo phố · Đi chơi",
    "color": [
      "black",
      "green"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer đen",
      "Áo thun xanh rêu",
      "Quần jeans đen"
    ]
  },
  {
    "id": "men-22",
    "title": "Sơ mi khoác be và quần navy",
    "name": "Sơ mi khoác be và quần navy",
    "audience": "men",
    "styleIds": [
      "school",
      "work",
      "social"
    ],
    "occasions": [
      "school",
      "work",
      "social"
    ],
    "image": "./assets/photos/men-22.jpg",
    "img": "./assets/photos/men-22.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "overshirt-beige"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-white"
        ],
        "substituteItemIds": [
          "tee-black"
        ]
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-navy"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 21,
    "tag": "Đi học · Công sở · Đi chơi",
    "color": [
      "beige",
      "white",
      "navy"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi khoác be",
      "Áo thun trắng",
      "Quần dài navy"
    ]
  },
  {
    "id": "men-23",
    "title": "Áo khoác đen và jeans xanh",
    "name": "Áo khoác đen và jeans xanh",
    "audience": "men",
    "styleIds": [
      "street",
      "social",
      "school"
    ],
    "occasions": [
      "street",
      "social",
      "school"
    ],
    "image": "./assets/photos/men-23.jpg",
    "img": "./assets/photos/men-23.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "jacket-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "jeans-blue"
        ],
        "substituteItemIds": [
          "jeans-black"
        ]
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 22,
    "tag": "Dạo phố · Đi chơi · Đi học",
    "color": [
      "black",
      "blue"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo khoác đen",
      "Áo thun đen",
      "Quần jeans xanh dương"
    ]
  },
  {
    "id": "men-24",
    "title": "Bộ suit xanh rêu và sơ mi xanh",
    "name": "Bộ suit xanh rêu và sơ mi xanh",
    "audience": "men",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/men-24.jpg",
    "img": "./assets/photos/men-24.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-green"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-blue"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-green"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 23,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "green",
      "blue"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer xanh rêu",
      "Áo sơ mi xanh dương",
      "Quần dài xanh rêu"
    ]
  },
  {
    "id": "men-25",
    "title": "Áo xám và quần đen rộng",
    "name": "Áo xám và quần đen rộng",
    "audience": "men",
    "styleIds": [
      "school",
      "street",
      "social"
    ],
    "occasions": [
      "school",
      "street",
      "social"
    ],
    "image": "./assets/photos/men-25.jpg",
    "img": "./assets/photos/men-25.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "knit-gray"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 24,
    "tag": "Đi học · Dạo phố · Đi chơi",
    "color": [
      "gray",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo dệt kim xám",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-26",
    "title": "Bộ suit nâu và sơ mi xanh",
    "name": "Bộ suit nâu và sơ mi xanh",
    "audience": "men",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/men-26.jpg",
    "img": "./assets/photos/men-26.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-blue"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-brown"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 25,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "brown",
      "blue"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer nâu",
      "Áo sơ mi xanh dương",
      "Quần dài nâu"
    ]
  },
  {
    "id": "men-27",
    "title": "Sơ mi đen và quần trắng",
    "name": "Sơ mi đen và quần trắng",
    "audience": "men",
    "styleIds": [
      "school",
      "work",
      "social"
    ],
    "occasions": [
      "school",
      "work",
      "social"
    ],
    "image": "./assets/photos/men-27.jpg",
    "img": "./assets/photos/men-27.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-white"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 26,
    "tag": "Đi học · Công sở · Đi chơi",
    "color": [
      "black",
      "white"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi đen",
      "Quần dài trắng"
    ]
  },
  {
    "id": "men-28",
    "title": "Áo khoác đen phối đơn sắc",
    "name": "Áo khoác đen phối đơn sắc",
    "audience": "men",
    "styleIds": [
      "street",
      "social"
    ],
    "occasions": [
      "street",
      "social"
    ],
    "image": "./assets/photos/men-28.jpg",
    "img": "./assets/photos/men-28.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "jacket-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 27,
    "tag": "Dạo phố · Đi chơi",
    "color": [
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo khoác đen",
      "Áo sơ mi đen",
      "Quần dài đen"
    ]
  },
  {
    "id": "men-29",
    "title": "Sơ mi hoa và quần short đen",
    "name": "Sơ mi hoa và quần short đen",
    "audience": "men",
    "styleIds": [
      "street",
      "social"
    ],
    "occasions": [
      "street",
      "social"
    ],
    "image": "./assets/photos/men-29.jpg",
    "img": "./assets/photos/men-29.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "floralshirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "shorts-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 28,
    "tag": "Dạo phố · Đi chơi",
    "color": [
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi hoa đen",
      "Quần short đen"
    ]
  },
  {
    "id": "men-30",
    "title": "Áo thun trắng và quần đen rộng",
    "name": "Áo thun trắng và quần đen rộng",
    "audience": "men",
    "styleIds": [
      "school",
      "social",
      "street"
    ],
    "occasions": [
      "school",
      "social",
      "street"
    ],
    "image": "./assets/photos/men-30.jpg",
    "img": "./assets/photos/men-30.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-white"
        ],
        "substituteItemIds": [
          "tee-black"
        ]
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 29,
    "tag": "Đi học · Đi chơi · Dạo phố",
    "color": [
      "white",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo thun trắng",
      "Quần dài đen"
    ]
  },
  {
    "id": "women-01",
    "title": "Áo be và quần navy",
    "name": "Áo be và quần navy",
    "audience": "women",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/women-01.jpg",
    "img": "./assets/photos/women-01.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "knit-beige"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-navy"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 30,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "beige",
      "navy"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo dệt kim be",
      "Quần dài navy"
    ]
  },
  {
    "id": "women-02",
    "title": "Sơ mi nâu và chân váy be",
    "name": "Sơ mi nâu và chân váy be",
    "audience": "women",
    "styleIds": [
      "work",
      "social"
    ],
    "occasions": [
      "work",
      "social"
    ],
    "image": "./assets/photos/women-02.jpg",
    "img": "./assets/photos/women-02.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "skirt-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 31,
    "tag": "Công sở · Đi chơi",
    "color": [
      "brown",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi nâu",
      "Chân váy dài be"
    ]
  },
  {
    "id": "women-03",
    "title": "Sơ mi đen và quần be",
    "name": "Sơ mi đen và quần be",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation",
      "social"
    ],
    "occasions": [
      "work",
      "presentation",
      "social"
    ],
    "image": "./assets/photos/women-03.jpg",
    "img": "./assets/photos/women-03.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 32,
    "tag": "Công sở · Thuyết trình/phỏng vấn · Đi chơi",
    "color": [
      "black",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi đen",
      "Quần dài be"
    ]
  },
  {
    "id": "women-04",
    "title": "Sơ mi xanh và quần đen",
    "name": "Sơ mi xanh và quần đen",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation",
      "school"
    ],
    "occasions": [
      "work",
      "presentation",
      "school"
    ],
    "image": "./assets/photos/women-04.jpg",
    "img": "./assets/photos/women-04.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-blue"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 33,
    "tag": "Công sở · Thuyết trình/phỏng vấn · Đi học",
    "color": [
      "blue",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi xanh dương",
      "Quần dài đen"
    ]
  },
  {
    "id": "women-05",
    "title": "Áo thun xanh và quần trắng",
    "name": "Áo thun xanh và quần trắng",
    "audience": "women",
    "styleIds": [
      "school",
      "social",
      "street"
    ],
    "occasions": [
      "school",
      "social",
      "street"
    ],
    "image": "./assets/photos/women-05.jpg",
    "img": "./assets/photos/women-05.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-green"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-white"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 34,
    "tag": "Đi học · Đi chơi · Dạo phố",
    "color": [
      "green",
      "white"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo thun xanh rêu",
      "Quần dài trắng"
    ]
  },
  {
    "id": "women-06",
    "title": "Sơ mi nâu và quần be",
    "name": "Sơ mi nâu và quần be",
    "audience": "women",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/women-06.jpg",
    "img": "./assets/photos/women-06.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 35,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "brown",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi nâu",
      "Quần dài be"
    ]
  },
  {
    "id": "women-07",
    "title": "Suit đen và sơ mi trắng",
    "name": "Suit đen và sơ mi trắng",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/women-07.jpg",
    "img": "./assets/photos/women-07.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-white"
        ],
        "substituteItemIds": [
          "shirt-cream"
        ]
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 36,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "black",
      "white"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer đen",
      "Áo sơ mi trắng",
      "Quần dài đen"
    ]
  },
  {
    "id": "women-08",
    "title": "Áo nơ be và quần nâu",
    "name": "Áo nơ be và quần nâu",
    "audience": "women",
    "styleIds": [
      "work",
      "social"
    ],
    "occasions": [
      "work",
      "social"
    ],
    "image": "./assets/photos/women-08.jpg",
    "img": "./assets/photos/women-08.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "bowblouse-beige"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-brown"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 37,
    "tag": "Công sở · Đi chơi",
    "color": [
      "beige",
      "brown"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blouse thắt nơ be",
      "Quần dài nâu"
    ]
  },
  {
    "id": "women-09",
    "title": "Sơ mi xanh và quần be",
    "name": "Sơ mi xanh và quần be",
    "audience": "women",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/women-09.jpg",
    "img": "./assets/photos/women-09.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-blue"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 38,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "blue",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi xanh dương",
      "Quần dài be"
    ]
  },
  {
    "id": "women-10",
    "title": "Sơ mi kem và quần be",
    "name": "Sơ mi kem và quần be",
    "audience": "women",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/women-10.jpg",
    "img": "./assets/photos/women-10.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-cream"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 39,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "cream",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi kem",
      "Quần dài be"
    ]
  },
  {
    "id": "women-11",
    "title": "Sơ mi sọc và quần xám",
    "name": "Sơ mi sọc và quần xám",
    "audience": "women",
    "styleIds": [
      "work",
      "social"
    ],
    "occasions": [
      "work",
      "social"
    ],
    "image": "./assets/photos/women-11.jpg",
    "img": "./assets/photos/women-11.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "stripedshirt-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 40,
    "tag": "Công sở · Đi chơi",
    "color": [
      "brown",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi sọc nâu",
      "Quần dài xám"
    ]
  },
  {
    "id": "women-12",
    "title": "Áo nơ trắng và chân váy ngắn nâu",
    "name": "Áo nơ trắng và chân váy ngắn nâu",
    "audience": "women",
    "styleIds": [
      "social",
      "school"
    ],
    "occasions": [
      "social",
      "school"
    ],
    "image": "./assets/photos/women-12.jpg",
    "img": "./assets/photos/women-12.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "bowblouse-white"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "miniskirt-brown"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 41,
    "tag": "Đi chơi · Đi học",
    "color": [
      "white",
      "brown"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blouse thắt nơ trắng",
      "Chân váy ngắn nâu"
    ]
  },
  {
    "id": "women-13",
    "title": "Sơ mi trắng và quần navy",
    "name": "Sơ mi trắng và quần navy",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/women-13.jpg",
    "img": "./assets/photos/women-13.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-white"
        ],
        "substituteItemIds": [
          "shirt-cream"
        ]
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-navy"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 42,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "white",
      "navy"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi trắng",
      "Quần dài navy"
    ]
  },
  {
    "id": "women-14",
    "title": "Sơ mi trắng và quần đen",
    "name": "Sơ mi trắng và quần đen",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation",
      "school"
    ],
    "occasions": [
      "work",
      "presentation",
      "school"
    ],
    "image": "./assets/photos/women-14.jpg",
    "img": "./assets/photos/women-14.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-white"
        ],
        "substituteItemIds": [
          "shirt-cream"
        ]
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 43,
    "tag": "Công sở · Thuyết trình/phỏng vấn · Đi học",
    "color": [
      "white",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi trắng",
      "Quần dài đen"
    ]
  },
  {
    "id": "women-15",
    "title": "Blazer nâu và chân váy đồng màu",
    "name": "Blazer nâu và chân váy đồng màu",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/women-15.jpg",
    "img": "./assets/photos/women-15.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "inner-white"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "kneeskirt-brown"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 44,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "brown",
      "white"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer nâu",
      "Áo mặc trong trắng",
      "Chân váy ngang gối nâu"
    ]
  },
  {
    "id": "women-16",
    "title": "Blazer xanh rêu và quần xám",
    "name": "Blazer xanh rêu và quần xám",
    "audience": "women",
    "styleIds": [
      "school",
      "work",
      "street"
    ],
    "occasions": [
      "school",
      "work",
      "street"
    ],
    "image": "./assets/photos/women-16.jpg",
    "img": "./assets/photos/women-16.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-green"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 45,
    "tag": "Đi học · Công sở · Dạo phố",
    "color": [
      "green",
      "black",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer xanh rêu",
      "Áo thun đen",
      "Quần dài xám"
    ]
  },
  {
    "id": "women-17",
    "title": "Blazer nâu và quần be",
    "name": "Blazer nâu và quần be",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation",
      "social"
    ],
    "occasions": [
      "work",
      "presentation",
      "social"
    ],
    "image": "./assets/photos/women-17.jpg",
    "img": "./assets/photos/women-17.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-brown"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-beige"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 46,
    "tag": "Công sở · Thuyết trình/phỏng vấn · Đi chơi",
    "color": [
      "brown",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer nâu",
      "Áo thun nâu",
      "Quần dài be"
    ]
  },
  {
    "id": "women-18",
    "title": "Suit đen phối áo trong đen",
    "name": "Suit đen phối áo trong đen",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/women-18.jpg",
    "img": "./assets/photos/women-18.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "tee-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 47,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer đen",
      "Áo thun đen",
      "Quần dài đen"
    ]
  },
  {
    "id": "women-19",
    "title": "Sơ mi đỏ rượu và quần đen",
    "name": "Sơ mi đỏ rượu và quần đen",
    "audience": "women",
    "styleIds": [
      "work",
      "social"
    ],
    "occasions": [
      "work",
      "social"
    ],
    "image": "./assets/photos/women-19.jpg",
    "img": "./assets/photos/women-19.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-burgundy"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 48,
    "tag": "Công sở · Đi chơi",
    "color": [
      "burgundy",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi đỏ rượu",
      "Quần dài đen"
    ]
  },
  {
    "id": "women-20",
    "title": "Cardigan xanh nhạt và quần trắng",
    "name": "Cardigan xanh nhạt và quần trắng",
    "audience": "women",
    "styleIds": [
      "school",
      "social"
    ],
    "occasions": [
      "school",
      "social"
    ],
    "image": "./assets/photos/women-20.jpg",
    "img": "./assets/photos/women-20.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "cardigan-blue"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "inner-white"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-white"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 49,
    "tag": "Đi học · Đi chơi",
    "color": [
      "blue",
      "white"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo cardigan xanh dương",
      "Áo mặc trong trắng",
      "Quần dài trắng"
    ]
  },
  {
    "id": "women-21",
    "title": "Polo xanh và quần navy",
    "name": "Polo xanh và quần navy",
    "audience": "women",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/women-21.jpg",
    "img": "./assets/photos/women-21.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "polo-blue"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-navy"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 50,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "blue",
      "navy"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo polo xanh dương",
      "Quần dài navy"
    ]
  },
  {
    "id": "women-22",
    "title": "Sơ mi đen và quần xám",
    "name": "Sơ mi đen và quần xám",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/women-22.jpg",
    "img": "./assets/photos/women-22.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 51,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "black",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi đen",
      "Quần dài xám"
    ]
  },
  {
    "id": "women-23",
    "title": "Sơ mi đen phối đơn sắc",
    "name": "Sơ mi đen phối đơn sắc",
    "audience": "women",
    "styleIds": [
      "work",
      "social"
    ],
    "occasions": [
      "work",
      "social"
    ],
    "image": "./assets/photos/women-23.jpg",
    "img": "./assets/photos/women-23.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-black"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 52,
    "tag": "Công sở · Đi chơi",
    "color": [
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi đen",
      "Quần dài đen"
    ]
  },
  {
    "id": "women-24",
    "title": "Sơ mi navy và quần nâu",
    "name": "Sơ mi navy và quần nâu",
    "audience": "women",
    "styleIds": [
      "work",
      "social",
      "street"
    ],
    "occasions": [
      "work",
      "social",
      "street"
    ],
    "image": "./assets/photos/women-24.jpg",
    "img": "./assets/photos/women-24.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-navy"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-brown"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 53,
    "tag": "Công sở · Đi chơi · Dạo phố",
    "color": [
      "navy",
      "brown"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi navy",
      "Quần dài nâu"
    ]
  },
  {
    "id": "women-25",
    "title": "Blazer kem và quần nâu",
    "name": "Blazer kem và quần nâu",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation",
      "social"
    ],
    "occasions": [
      "work",
      "presentation",
      "social"
    ],
    "image": "./assets/photos/women-25.jpg",
    "img": "./assets/photos/women-25.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "closedblazer-cream"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-brown"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 54,
    "tag": "Công sở · Thuyết trình/phỏng vấn · Đi chơi",
    "color": [
      "cream",
      "brown"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer cài kín kem",
      "Quần dài nâu"
    ]
  },
  {
    "id": "women-26",
    "title": "Sơ mi xanh rêu và quần trắng",
    "name": "Sơ mi xanh rêu và quần trắng",
    "audience": "women",
    "styleIds": [
      "work",
      "school",
      "social"
    ],
    "occasions": [
      "work",
      "school",
      "social"
    ],
    "image": "./assets/photos/women-26.jpg",
    "img": "./assets/photos/women-26.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-green"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-white"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 55,
    "tag": "Công sở · Đi học · Đi chơi",
    "color": [
      "green",
      "white"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi xanh rêu",
      "Quần dài trắng"
    ]
  },
  {
    "id": "women-27",
    "title": "Bộ suit kem và áo trong be",
    "name": "Bộ suit kem và áo trong be",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation"
    ],
    "occasions": [
      "work",
      "presentation"
    ],
    "image": "./assets/photos/women-27.jpg",
    "img": "./assets/photos/women-27.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "outerwear",
        "acceptedItemIds": [
          "blazer-cream"
        ],
        "substituteItemIds": []
      },
      {
        "id": "top",
        "acceptedItemIds": [
          "inner-beige"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "pants-cream"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 56,
    "tag": "Công sở · Thuyết trình/phỏng vấn",
    "color": [
      "cream",
      "beige"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo blazer kem",
      "Áo mặc trong be",
      "Quần dài kem"
    ]
  },
  {
    "id": "women-28",
    "title": "Sơ mi trắng và chân váy đen",
    "name": "Sơ mi trắng và chân váy đen",
    "audience": "women",
    "styleIds": [
      "work",
      "presentation",
      "social"
    ],
    "occasions": [
      "work",
      "presentation",
      "social"
    ],
    "image": "./assets/photos/women-28.jpg",
    "img": "./assets/photos/women-28.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "shirt-white"
        ],
        "substituteItemIds": [
          "shirt-cream"
        ]
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "skirt-black"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.",
      "Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 57,
    "tag": "Công sở · Thuyết trình/phỏng vấn · Đi chơi",
    "color": [
      "white",
      "black"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi trắng",
      "Chân váy dài đen"
    ]
  },
  {
    "id": "women-29",
    "title": "Áo kẻ xanh và quần short navy",
    "name": "Áo kẻ xanh và quần short navy",
    "audience": "women",
    "styleIds": [
      "social",
      "street"
    ],
    "occasions": [
      "social",
      "street"
    ],
    "image": "./assets/photos/women-29.jpg",
    "img": "./assets/photos/women-29.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "checktop-green"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "shorts-navy"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 58,
    "tag": "Đi chơi · Dạo phố",
    "color": [
      "green",
      "navy"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo kẻ không tay xanh rêu",
      "Quần short navy"
    ]
  },
  {
    "id": "women-30",
    "title": "Áo gile xanh nhạt và jeans xám",
    "name": "Áo gile xanh nhạt và jeans xám",
    "audience": "women",
    "styleIds": [
      "school",
      "social",
      "street"
    ],
    "occasions": [
      "school",
      "social",
      "street"
    ],
    "image": "./assets/photos/women-30.jpg",
    "img": "./assets/photos/women-30.jpg",
    "imageSource": "Thư viện ảnh phối đồ StyleMIX",
    "fullBodyReviewed": true,
    "requiredSlots": [
      {
        "id": "top",
        "acceptedItemIds": [
          "vest-blue"
        ],
        "substituteItemIds": []
      },
      {
        "id": "bottom",
        "acceptedItemIds": [
          "jeans-gray"
        ],
        "substituteItemIds": []
      }
    ],
    "optionalItems": [],
    "instructions": [
      "Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.",
      "Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.",
      "Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc."
    ],
    "editorialOrder": 59,
    "tag": "Đi học · Đi chơi · Dạo phố",
    "color": [
      "blue",
      "gray"
    ],
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo gile xanh dương",
      "Quần jeans xám"
    ]
  }
];

/* ── Style Modal Data ─────────────────────────────────────── */
window.STYLE_DATA = {
  "streetwear": {
    "title": "Áo khoác đen và jeans xanh",
    "tag": "Dạo phố · Đi chơi · Đi học",
    "img": "./assets/photos/men-23.jpg",
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo khoác đen",
      "Áo thun đen",
      "Quần jeans xanh dương"
    ]
  },
  "minimal": {
    "title": "Sơ mi nâu và quần be",
    "tag": "Công sở · Đi học · Đi chơi",
    "img": "./assets/photos/women-06.jpg",
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi nâu",
      "Quần dài be"
    ]
  },
  "vintage": {
    "title": "Sơ mi navy và quần xám",
    "tag": "Công sở · Đi học · Đi chơi",
    "img": "./assets/photos/men-03.jpg",
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo sơ mi navy",
      "Quần dài xám"
    ]
  },
  "sporty": {
    "title": "Áo kẻ xanh và quần short navy",
    "tag": "Đi chơi · Dạo phố",
    "img": "./assets/photos/women-29.jpg",
    "desc": "Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.",
    "items": [
      "Áo kẻ không tay xanh rêu",
      "Quần short navy"
    ]
  }
};

/* ── Render & Filter ──────────────────────────────────────── */
let currentFilter = 'all';

function renderOutfits(data) {
    const grid = document.getElementById('outfitGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const samples=window.StyleMixShowcase.representatives(data, 8);
    const summary=document.getElementById('gallerySummary');if(summary)summary.textContent=`${samples.length} bộ tiêu biểu. Khám phá thêm cách phối trong thư viện.`;
    samples.forEach((o, i) => {
        const card = window.createOutfitCard(o, (i % 4) * 0.07);
        grid.appendChild(card);
    });
    const link=document.getElementById('galleryMore');if(link){const params=new URLSearchParams();const query=document.getElementById('homeSearch')?.value||'';if(query)params.set('q',query);if(currentFilter!=='all')params.set('color',currentFilter);link.href='./outfits.html'+(params.size?'?'+params:'');}
    window.initScrollReveal?.();
    window.bindCursorHover?.();
}

window.filterColor = function (el, color) {
    document.querySelectorAll('.color-pill').forEach(p => p.classList.remove('active'));
    el.classList.add('active');
    currentFilter = color;
    applyHomeFilters();
};

function applyHomeFilters() {
    const list=window.CatalogFilter.filterItems(OUTFITS,{color:currentFilter,query:document.getElementById('homeSearch')?.value});
    renderOutfits(list);
    if(!list.length){const p=document.createElement('p');p.className='catalog-message';p.textContent='Không có outfit tham khảo với điều kiện này. Đổi màu hoặc từ khóa để thử lại.';document.getElementById('outfitGrid').append(p);}
}
document.getElementById('homeSearch')?.addEventListener('input',applyHomeFilters);
function buildHomeColorPills() {
    const wrap=document.getElementById('homeColorPills');
    if(!wrap) return;
    const names={all:'Tất cả',black:'Đen',white:'Trắng',gray:'Xám',blue:'Xanh dương',beige:'Be',brown:'Nâu',green:'Xanh rêu',navy:'Navy',cream:'Kem',burgundy:'Đỏ rượu'};
    const hex={black:'#303034',white:'#fff',gray:'#96969c',blue:'#6484a1',beige:'#c4ae8b',brown:'#6d4d35',green:'#566047',navy:'#233345',cream:'#e8dfcd',burgundy:'#74323f'};
    const values=['all',...new Set(OUTFITS.flatMap(o=>[o.color].flat()))];
    wrap.replaceChildren(...values.map(color=>{
        const button=document.createElement('button'),dot=document.createElement('span');
        button.type='button';button.className='color-pill'+(color===currentFilter?' active':'');
        dot.className='color-dot';dot.style.background=hex[color]||'transparent';
        button.append(dot,document.createTextNode(names[color]||color));
        button.addEventListener('click',()=>window.filterColor(button,color));return button;
    }));
}
buildHomeColorPills();


/* ── Trending Slider ──────────────────────────────────────── */
(function initSlider() {
    const track=document.getElementById('trendingTrack'),dots=document.getElementById('sliderDots');
    if(!track||!dots)return;
    const frame=track.parentElement,prev=document.querySelector('[aria-label="Phong cách trước"]'),next=document.querySelector('[aria-label="Phong cách tiếp theo"]');
    let index=0,stops=[];
    function go(i){
        index=Math.max(0,Math.min(i,stops.length-1));track.style.transform=`translateX(-${stops[index]||0}px)`;
        dots.querySelectorAll('button').forEach((button,k)=>{button.classList.toggle('active',k===index);button.setAttribute('aria-pressed',String(k===index));});
        prev.disabled=index===0;next.disabled=index===stops.length-1;
    }
    function measure(){
        const slide=track.querySelector('.trending__slide'),gap=parseFloat(getComputedStyle(track).gap)||0;
        stops=window.StyleMixShowcase.sliderStops(frame.clientWidth,track.scrollWidth,slide.offsetWidth+gap);
        dots.replaceChildren();stops.forEach((_,i)=>{const button=document.createElement('button');button.type='button';button.className='slider-dot';button.setAttribute('aria-label','Nhóm phong cách '+(i+1));button.addEventListener('click',()=>go(i));dots.append(button);});go(index);
    }
    window.slideMove=dir=>go(index+dir);window.addEventListener('resize',measure);measure();
})();

/* ── Hero entrance ────────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
    renderOutfits(OUTFITS);
    setTimeout(() => {
        document.querySelectorAll('.hero .reveal').forEach((el, i) =>
            setTimeout(() => el.classList.add('visible'), i * 130));
    }, 150);
});
