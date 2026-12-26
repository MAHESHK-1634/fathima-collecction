/// Firestore-ready & Cloudinary-ready domain models for Fathima Ladis Collection Admin App.
/// In production, each model maps cleanly to a Firestore collection + document ID.

class AdminUser {
  final String id;
  final String name;
  final String email;
  final String phone;
  final String roleId;
  final String roleLabel;
  final String avatarAsset;

  const AdminUser({
    required this.id,
    required this.name,
    required this.email,
    required this.phone,
    required this.roleId,
    required this.roleLabel,
    required this.avatarAsset,
  });

  AdminUser copyWith({String? roleId, String? roleLabel}) => AdminUser(
        id: id,
        name: name,
        email: email,
        phone: phone,
        roleId: roleId ?? this.roleId,
        roleLabel: roleLabel ?? this.roleLabel,
        avatarAsset: avatarAsset,
      );
}

class RoleModel {
  final String id;
  final String name;
  final String description;
  final List<String> modules;

  const RoleModel({
    required this.id,
    required this.name,
    required this.description,
    required this.modules,
  });
}

class CategoryModel {
  final String id;
  final String name;
  final String slug;
  final String imageAsset;
  final List<String> subcategories;
  final bool active;
  final int displayOrder;

  const CategoryModel({
    required this.id,
    required this.name,
    required this.slug,
    required this.imageAsset,
    required this.subcategories,
    this.active = true,
    this.displayOrder = 1,
  });

  CategoryModel copyWith({
    String? name,
    String? slug,
    String? imageAsset,
    List<String>? subcategories,
    bool? active,
    int? displayOrder,
  }) =>
      CategoryModel(
        id: id,
        name: name ?? this.name,
        slug: slug ?? this.slug,
        imageAsset: imageAsset ?? this.imageAsset,
        subcategories: subcategories ?? this.subcategories,
        active: active ?? this.active,
        displayOrder: displayOrder ?? this.displayOrder,
      );
}

class ProductVariant {
  final String sku;
  final String size;
  final String colorName;
  final int colorHex;
  final int stock;
  final int reserved;

  const ProductVariant({
    required this.sku,
    required this.size,
    required this.colorName,
    required this.colorHex,
    required this.stock,
    this.reserved = 0,
  });

  int get available => (stock - reserved).clamp(0, 99999);

  String get stockStatus {
    if (available <= 0) return 'Out of Stock';
    if (available <= 5) return 'Low Stock';
    return 'In Stock';
  }

  ProductVariant copyWith({String? sku, int? stock, int? reserved}) =>
      ProductVariant(
        sku: sku ?? this.sku,
        size: size,
        colorName: colorName,
        colorHex: colorHex,
        stock: stock ?? this.stock,
        reserved: reserved ?? this.reserved,
      );
}

class ProductModel {
  final String id;
  final String name;
  final String slug;
  final String category;
  final String subcategory;
  final int mrp;
  final int sellingPrice;
  final int costPrice;
  final String fabric;
  final String careInstructions;
  final String description;
  final List<String> imageAssets;
  final List<ProductVariant> variants;
  final bool active;
  final bool isNewArrival;
  final bool isBestSeller;
  final bool isTrending;
  final double rating;
  final int reviewCount;

  const ProductModel({
    required this.id,
    required this.name,
    required this.slug,
    required this.category,
    required this.subcategory,
    required this.mrp,
    required this.sellingPrice,
    this.costPrice = 0,
    required this.fabric,
    required this.careInstructions,
    required this.description,
    required this.imageAssets,
    required this.variants,
    this.active = true,
    this.isNewArrival = false,
    this.isBestSeller = false,
    this.isTrending = false,
    this.rating = 4.8,
    this.reviewCount = 12,
  });

  int get effectiveCostPrice => costPrice > 0 ? costPrice : (sellingPrice * 0.58).round();

  int get discountPercent =>
      mrp > 0 ? (((mrp - sellingPrice) / mrp) * 100).round().clamp(0, 95) : 0;

  int get totalStock =>
      variants.fold<int>(0, (sum, v) => sum + v.available);

  String get primaryImage =>
      imageAssets.isNotEmpty ? imageAssets.first : 'assets/images/prod-cream-top.jpg';

  ProductModel copyWith({
    String? name,
    String? category,
    String? subcategory,
    int? mrp,
    int? sellingPrice,
    int? costPrice,
    String? fabric,
    String? description,
    List<String>? imageAssets,
    List<ProductVariant>? variants,
    bool? active,
    bool? isNewArrival,
    bool? isBestSeller,
    bool? isTrending,
  }) =>
      ProductModel(
        id: id,
        name: name ?? this.name,
        slug: slug,
        category: category ?? this.category,
        subcategory: subcategory ?? this.subcategory,
        mrp: mrp ?? this.mrp,
        sellingPrice: sellingPrice ?? this.sellingPrice,
        costPrice: costPrice ?? this.costPrice,
        fabric: fabric ?? this.fabric,
        careInstructions: careInstructions,
        description: description ?? this.description,
        imageAssets: imageAssets ?? this.imageAssets,
        variants: variants ?? this.variants,
        active: active ?? this.active,
        isNewArrival: isNewArrival ?? this.isNewArrival,
        isBestSeller: isBestSeller ?? this.isBestSeller,
        isTrending: isTrending ?? this.isTrending,
        rating: rating,
        reviewCount: reviewCount,
      );
}

class OrderItem {
  final String productId;
  final String name;
  final String sku;
  final String size;
  final String color;
  final int qty;
  final int unitPrice;
  final String imageAsset;

  const OrderItem({
    required this.productId,
    required this.name,
    required this.sku,
    required this.size,
    required this.color,
    required this.qty,
    required this.unitPrice,
    required this.imageAsset,
  });
}

class OrderModel {
  final String id;
  final String customerId;
  final String customerName;
  final String customerPhone;
  final String customerEmail;
  final String addressLine;
  final String city;
  final String state;
  final String pincode;
  final String date;
  final String paymentMethod;
  final String paymentStatus; // Paid | Pending | Refunded | Failed
  final String codCollectionStatus; // Pending Collection | Collected | N/A | Cancelled
  final String status; // Confirmed | Processing | Packed | Shipped | Out for Delivery | Delivered | Cancelled
  final int subtotal;
  final int discount;
  final int shipping;
  final int total;
  final String courier;
  final String trackingId;
  final String expectedDelivery;
  final String adminNote;
  final List<OrderItem> items;

  const OrderModel({
    required this.id,
    required this.customerId,
    required this.customerName,
    required this.customerPhone,
    required this.customerEmail,
    required this.addressLine,
    required this.city,
    required this.state,
    required this.pincode,
    required this.date,
    required this.paymentMethod,
    required this.paymentStatus,
    required this.codCollectionStatus,
    required this.status,
    required this.subtotal,
    required this.discount,
    required this.shipping,
    required this.total,
    required this.courier,
    required this.trackingId,
    required this.expectedDelivery,
    this.adminNote = '',
    required this.items,
  });

  bool get isCompleted => status == 'Delivered' || status == 'Completed';
  String get invoiceNumber => 'INV-$id';
  int get taxableValue => (total / 1.05).round();
  int get totalGst => (total - taxableValue).clamp(0, total);

  OrderModel copyWith({
    String? paymentStatus,
    String? codCollectionStatus,
    String? status,
    String? courier,
    String? trackingId,
    String? adminNote,
  }) =>
      OrderModel(
        id: id,
        customerId: customerId,
        customerName: customerName,
        customerPhone: customerPhone,
        customerEmail: customerEmail,
        addressLine: addressLine,
        city: city,
        state: state,
        pincode: pincode,
        date: date,
        paymentMethod: paymentMethod,
        paymentStatus: paymentStatus ?? this.paymentStatus,
        codCollectionStatus: codCollectionStatus ?? this.codCollectionStatus,
        status: status ?? this.status,
        subtotal: subtotal,
        discount: discount,
        shipping: shipping,
        total: total,
        courier: courier ?? this.courier,
        trackingId: trackingId ?? this.trackingId,
        expectedDelivery: expectedDelivery,
        adminNote: adminNote ?? this.adminNote,
        items: items,
      );
}

class ReturnRequestModel {
  final String id;
  final String orderId;
  final String customerName;
  final String customerPhone;
  final String productName;
  final String imageAsset;
  final String size;
  final String color;
  final String type; // Refund | Exchange
  final String? replacementSize;
  final String reason;
  final String description;
  final String requestDate;
  final String status; // Requested | Pending | Approved | Rejected | Completed
  final String adminNote;

  const ReturnRequestModel({
    required this.id,
    required this.orderId,
    required this.customerName,
    required this.customerPhone,
    required this.productName,
    required this.imageAsset,
    required this.size,
    required this.color,
    required this.type,
    this.replacementSize,
    required this.reason,
    required this.description,
    required this.requestDate,
    required this.status,
    this.adminNote = '',
  });

  ReturnRequestModel copyWith({String? status, String? adminNote}) => ReturnRequestModel(
        id: id,
        orderId: orderId,
        customerName: customerName,
        customerPhone: customerPhone,
        productName: productName,
        imageAsset: imageAsset,
        size: size,
        color: color,
        type: type,
        replacementSize: replacementSize,
        reason: reason,
        description: description,
        requestDate: requestDate,
        status: status ?? this.status,
        adminNote: adminNote ?? this.adminNote,
      );
}

class CustomerModel {
  final String id;
  final String name;
  final String email;
  final String phone;
  final String city;
  final String state;
  final String joined;
  final int totalOrders;
  final int totalSpend;
  final String status; // Active | Inactive
  final String savedAddress;

  const CustomerModel({
    required this.id,
    required this.name,
    required this.email,
    required this.phone,
    required this.city,
    required this.state,
    required this.joined,
    required this.totalOrders,
    required this.totalSpend,
    required this.status,
    required this.savedAddress,
  });

  String get loginHandle => '@${email.split('@').first}';
  String get loyaltyTier => totalSpend >= 15000
      ? 'VIP Patron'
      : totalSpend >= 8000
          ? 'Gold Member'
          : 'Member';
  int get avgOrderValue =>
      totalOrders > 0 ? (totalSpend / totalOrders).round() : 0;

  CustomerModel copyWith({String? status}) => CustomerModel(
        id: id,
        name: name,
        email: email,
        phone: phone,
        city: city,
        state: state,
        joined: joined,
        totalOrders: totalOrders,
        totalSpend: totalSpend,
        status: status ?? this.status,
        savedAddress: savedAddress,
      );
}

class BannerModel {
  final String id;
  final String eyebrow;
  final String title;
  final String subtitle;
  final String ctaText;
  final String imageAsset;
  final bool active;

  const BannerModel({
    required this.id,
    required this.eyebrow,
    required this.title,
    required this.subtitle,
    required this.ctaText,
    required this.imageAsset,
    required this.active,
  });

  BannerModel copyWith({
    bool? active,
    String? eyebrow,
    String? title,
    String? subtitle,
    String? ctaText,
    String? imageAsset,
  }) =>
      BannerModel(
        id: id,
        eyebrow: eyebrow ?? this.eyebrow,
        title: title ?? this.title,
        subtitle: subtitle ?? this.subtitle,
        ctaText: ctaText ?? this.ctaText,
        imageAsset: imageAsset ?? this.imageAsset,
        active: active ?? this.active,
      );
}

class ReviewModel {
  final String id;
  final String productId;
  final String productName;
  final String customerName;
  final int rating;
  final String title;
  final String comment;
  final String date;
  final String status; // Pending | Approved | Rejected | Hidden
  final String? imageAsset;

  const ReviewModel({
    required this.id,
    required this.productId,
    required this.productName,
    required this.customerName,
    required this.rating,
    required this.title,
    required this.comment,
    required this.date,
    required this.status,
    this.imageAsset,
  });

  ReviewModel copyWith({String? status}) => ReviewModel(
        id: id,
        productId: productId,
        productName: productName,
        customerName: customerName,
        rating: rating,
        title: title,
        comment: comment,
        date: date,
        status: status ?? this.status,
        imageAsset: imageAsset,
      );
}

class NotificationModel {
  final String id;
  final String type; // order | return | stock | review | payment
  final String title;
  final String detail;
  final String timestamp;
  final bool read;
  final String targetRoute; // orders | returns | stock | reviews
  final String? targetId;

  const NotificationModel({
    required this.id,
    required this.type,
    required this.title,
    required this.detail,
    required this.timestamp,
    required this.read,
    required this.targetRoute,
    this.targetId,
  });

  NotificationModel copyWith({bool? read}) => NotificationModel(
        id: id,
        type: type,
        title: title,
        detail: detail,
        timestamp: timestamp,
        read: read ?? this.read,
        targetRoute: targetRoute,
        targetId: targetId,
      );
}

class ActivityLogModel {
  final String id;
  final String adminName;
  final String module;
  final String action;
  final String recordId;
  final String timestamp;

  const ActivityLogModel({
    required this.id,
    required this.adminName,
    required this.module,
    required this.action,
    required this.recordId,
    required this.timestamp,
  });
}

class StaffModel {
  final String id;
  final String name;
  final String email;
  final String phone;
  final String roleId;
  final String roleName;
  final String joined;
  final bool active;

  const StaffModel({
    required this.id,
    required this.name,
    required this.email,
    required this.phone,
    required this.roleId,
    required this.roleName,
    required this.joined,
    required this.active,
  });

  StaffModel copyWith({bool? active, String? roleId, String? roleName}) =>
      StaffModel(
        id: id,
        name: name,
        email: email,
        phone: phone,
        roleId: roleId ?? this.roleId,
        roleName: roleName ?? this.roleName,
        joined: joined,
        active: active ?? this.active,
      );
}

class ShippingZoneModel {
  final String id;
  final String name;
  final int fee;
  final String days;

  const ShippingZoneModel({
    required this.id,
    required this.name,
    required this.fee,
    required this.days,
  });

  ShippingZoneModel copyWith({String? name, int? fee, String? days}) =>
      ShippingZoneModel(
        id: id,
        name: name ?? this.name,
        fee: fee ?? this.fee,
        days: days ?? this.days,
      );
}

class ShippingSettingsModel {
  final int baseCharge;
  final int freeShippingThreshold;
  final int codFee;
  final String standardEta;
  final bool codEnabled;
  final List<ShippingZoneModel> zones;

  const ShippingSettingsModel({
    required this.baseCharge,
    required this.freeShippingThreshold,
    required this.codFee,
    required this.standardEta,
    required this.codEnabled,
    this.zones = const [
      ShippingZoneModel(
        id: 'z1',
        name: 'South India (KL, TN, KA, AP, TS)',
        fee: 59,
        days: '2–4 days',
      ),
      ShippingZoneModel(
        id: 'z2',
        name: 'Metro Cities (Mumbai, Delhi, Kolkata, Pune)',
        fee: 79,
        days: '3–5 days',
      ),
      ShippingZoneModel(
        id: 'z3',
        name: 'Rest of India',
        fee: 99,
        days: '4–7 days',
      ),
    ],
  });

  ShippingSettingsModel copyWith({
    int? baseCharge,
    int? freeShippingThreshold,
    int? codFee,
    String? standardEta,
    bool? codEnabled,
    List<ShippingZoneModel>? zones,
  }) =>
      ShippingSettingsModel(
        baseCharge: baseCharge ?? this.baseCharge,
        freeShippingThreshold:
            freeShippingThreshold ?? this.freeShippingThreshold,
        codFee: codFee ?? this.codFee,
        standardEta: standardEta ?? this.standardEta,
        codEnabled: codEnabled ?? this.codEnabled,
        zones: zones ?? this.zones,
      );
}

class BusinessSettingsModel {
  final String storeName;
  final String websiteName;
  final String supportPhone;
  final String whatsappNumber;
  final String supportEmail;
  final String announcementText;
  final String storeAddress;
  final String currency;
  final String timezone;
  final String language;
  final String seoTitle;
  final String seoDescription;
  final bool codEnabled;
  final bool onlinePayEnabled;
  final bool whatsappOrderAlerts;
  final bool lowStockAlerts;

  const BusinessSettingsModel({
    required this.storeName,
    this.websiteName = 'Fathima Ladis Collection',
    this.supportPhone = '+91 84284 79218',
    required this.whatsappNumber,
    required this.supportEmail,
    required this.announcementText,
    required this.storeAddress,
    this.currency = 'INR (₹)',
    this.timezone = 'Asia/Kolkata (IST)',
    this.language = 'English (Tamil & Malayalam Ready)',
    this.seoTitle = 'Fathima Ladis Collection | Premium Indian Women’s Fashion',
    this.seoDescription =
        'Shop Banarasi sarees, embroidered Anarkalis, festive sets, and co-ords across India.',
    this.codEnabled = true,
    this.onlinePayEnabled = true,
    required this.whatsappOrderAlerts,
    required this.lowStockAlerts,
  });

  BusinessSettingsModel copyWith({
    String? storeName,
    String? websiteName,
    String? supportPhone,
    String? whatsappNumber,
    String? supportEmail,
    String? announcementText,
    String? storeAddress,
    String? currency,
    String? timezone,
    String? language,
    String? seoTitle,
    String? seoDescription,
    bool? codEnabled,
    bool? onlinePayEnabled,
    bool? whatsappOrderAlerts,
    bool? lowStockAlerts,
  }) =>
      BusinessSettingsModel(
        storeName: storeName ?? this.storeName,
        websiteName: websiteName ?? this.websiteName,
        supportPhone: supportPhone ?? this.supportPhone,
        whatsappNumber: whatsappNumber ?? this.whatsappNumber,
        supportEmail: supportEmail ?? this.supportEmail,
        announcementText: announcementText ?? this.announcementText,
        storeAddress: storeAddress ?? this.storeAddress,
        currency: currency ?? this.currency,
        timezone: timezone ?? this.timezone,
        language: language ?? this.language,
        seoTitle: seoTitle ?? this.seoTitle,
        seoDescription: seoDescription ?? this.seoDescription,
        codEnabled: codEnabled ?? this.codEnabled,
        onlinePayEnabled: onlinePayEnabled ?? this.onlinePayEnabled,
        whatsappOrderAlerts: whatsappOrderAlerts ?? this.whatsappOrderAlerts,
        lowStockAlerts: lowStockAlerts ?? this.lowStockAlerts,
      );
}
