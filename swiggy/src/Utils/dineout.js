
 export const dineout = {
        "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.StackedWidget",
            "header": {
                "title": "Discover best restaurants on Dineout",
                "headerStyling": {
                    "padding": {
                        "bottom": 32
                    },
                    "titleColor": "#02060C",
                    "titleFontName": "FONT_NAME_TAG_TEXT",
                    "showSeparator": true
                }
            },
            "tabs": [{
                "id": "trending",
                "title": "Trending restaurants",
                "selectedBgColor": "#1B1E24",
                "unselectedBgColor": "#FFFFFF",
                "selectedTextColor": "#FFFFFF",
                "unselectedTextColor": "#02060C",
                "selectedBorderColor": "#1B1E24",
                "unselectedBorderColor": "#D9DADB"
            }, {
                "id": "topStealDeals",
                "title": "Deals of the day",
                "selectedBgColor": "#1B1E24",
                "unselectedBgColor": "#FFFFFF",
                "selectedTextColor": "#FFFFFF",
                "unselectedTextColor": "#02060C",
                "selectedBorderColor": "#1B1E24",
                "unselectedBorderColor": "#D9DADB"
            }, {
                "id": "topRated",
                "title": "Pre-book offers",
                "selectedBgColor": "#1B1E24",
                "unselectedBgColor": "#FFFFFF",
                "selectedTextColor": "#FFFFFF",
                "unselectedTextColor": "#02060C",
                "selectedBorderColor": "#1B1E24",
                "unselectedBorderColor": "#D9DADB"
            }],
            "widgetTheme": {
                "defaultMode": {
                    "backgroundColour": "#FFFFFF",
                    "theme": "THEME_TYPE_LIGHT"
                },
                "darkMode": {}
            },
            "widgetSeparatorConfig": {
                "top": {
                    "padding": {
                        "top": 5
                    }
                },
                "bottom": {
                    "padding": {
                        "bottom": 5
                    }
                },
                "left": {},
                "right": {}
            },
            "id": "do_home_trending_hotdeals_Seo_StackedWidget",
            "info": [{
                "tabId": "trending",
                "layout": {
                    "rows": 1,
                    "columns": 10,
                    "widgetPadding": {},
                    "containerStyle": {
                        "containerPadding": {}
                    },
                    "scrollBar": {},
                    "displayStyle": "FULL_BLEED"
                },
                "stackedDetails": {
                    "dineoutRestaurants": {
                        "restaurants": [{
                            "info": {
                                "id": "21552",
                                "name": "Metro Grill",
                                "rating": {
                                    "value": "4.1",
                                    "count": 1775,
                                    "countDescription": "1K+ Google ratings"
                                },
                                "costForTwo": "₹1500 for two",
                                "cuisines": ["North Indian", "Chinese"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2025-02-20T07:33:21.335",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2025/2/20/dda2874d-be1a-42d9-86c1-9ea7a83afa8c_image287e6180abf6a45029e8c3cfabe3c58f2.JPG"
                                }],
                                "highlights": ["Alcohol served", "Parking available", "Free wifi", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "2.2 km",
                                    "landmarkName": "City Centre Mall",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "City Centre Mall, Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "vendorOffer": {
                                        "header": "FLAT 25% OFF",
                                        "offerLogo": {}
                                    },
                                    "customerOffer": {
                                        "header": "+Up to 10% off with HDFC Bank Credit Card",
                                        "offerLogo": {}
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "25% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 25% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 25
                                        }
                                    },
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=52b3be5e-99ef-4240-b9d2-32696fcb655b~~adtrid=3bd48364-249a-4b0b-af4d-df072d9ed84c~~adgrpid=52b3be5e-99ef-4240-b9d2-32696fcb655b#ag1~~cndid=21552~~bp=lg7TunOIWbVE4JVvpQlXmfRxDtjBIVz6hvPHe6/KdPr3TUXalsPBtCLuMy0h7sLgIceEqNMxQtY0uxOpPb7SFKtQBG9D~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226894~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=1900.667~~collid=116084",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 25% off",
                                        "subtitle": "on walk-in",
                                        "subtext": "+ 1 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/21552/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "1000254",
                                "name": "Food Lover",
                                "rating": {
                                    "value": "4.8",
                                    "count": 5,
                                    "countDescription": "5 Google ratings"
                                },
                                "costForTwo": "₹500 for two",
                                "cuisines": ["Chinese", "Biryani"],
                                "locality": " Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2024-11-30T11:20:54.157",
                                    "name": "Food",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2024/11/30/c5294a70-57ae-471d-b90c-b4b22728c81b_image06f04af40ff734890bc4400955e72d3e5.JPG"
                                }],
                                "highlights": ["Smoking area", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "1 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": " Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSAVE150",
                                        "description": " 10% off with GIRFSAVE150 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSAVE150"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSAVE150",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/1000254/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "137204",
                                "name": "CUE- Culinary Urban Experience",
                                "rating": {
                                    "value": "4.1",
                                    "count": 645,
                                    "countDescription": "645 Google ratings"
                                },
                                "costForTwo": "₹1300 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-08-23T03:51:15.689",
                                    "name": "ambience",
                                    "url": "v1661226678/vw0zrmp9gfallu8eklfo.jpg"
                                }],
                                "highlights": ["Parking available", "Smoking area", "SwiggyPay accepted", "Pure veg"],
                                "locationInfo": {
                                    "distanceString": "1.9 km",
                                    "landmarkName": "Manglam Paradise Mall",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Manglam Paradise Mall, Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 40% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "30% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 30% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 30
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "40% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 40% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 40
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 40% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vegClassifier": "VEG_CLASSIFIER_VEG",
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/137204/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "816534",
                                "name": "Kohu",
                                "rating": {
                                    "value": "4.1",
                                    "count": 177,
                                    "countDescription": "177 Google ratings"
                                },
                                "costForTwo": "₹2000 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Punjabi Bagh",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2024-01-20T08:51:07.838",
                                    "url": "v1705740669/68d48b76bc6220fcb6a15a0fdad46be8.jpg"
                                }],
                                "highlights": ["Alcohol served", "Reservation available", "Parking available", "Free wifi", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "7.2 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Punjabi Bagh, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 40% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "40% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 40% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 40
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }, {
                                        "logoCtx": {
                                            "text": "Free Dessert",
                                            "logo": "dineout/free_desert.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=9cb5dc00-66a3-4855-88f5-18fc3241204d~~adtrid=935b9691-57a8-4854-a0b9-c5cc90a1611d~~adgrpid=9cb5dc00-66a3-4855-88f5-18fc3241204d#ag1~~cndid=816534~~bp=F+oCC+JP2zlv80KpX1vzbyiZI+WN96Llovm8xS+MeWAykHDW+xMZjoyiQzT61g+oYr29Bw827Fal0f2SfvSsZqLrMUYR~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226894~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=4563.545~~collid=116084",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 40% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }, {
                                    "logo": {
                                        "logo": "dineout/free_desert.png"
                                    },
                                    "title": "Free Dessert",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/816534/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "371850",
                                "name": "Roslyn Coffee",
                                "rating": {
                                    "value": "3.9",
                                    "count": 268,
                                    "countDescription": "268 Google ratings"
                                },
                                "costForTwo": "₹800 for two",
                                "cuisines": ["Continental", "Fast Food"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-12-21T08:10:32.927",
                                    "url": "v1671610234/4257960e5156489346b1442c2ab66d94.webp"
                                }],
                                "highlights": ["Parking available", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "2.2 km",
                                    "landmarkName": "Unity One Mall",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Unity One Mall, Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "vendorOffer": {
                                        "header": "FLAT 10% OFF",
                                        "offerLogo": {}
                                    },
                                    "customerOffer": {
                                        "header": "+Up to 10% off with HDFC Bank Credit Card",
                                        "offerLogo": {}
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 10% off",
                                        "subtitle": "on walk-in",
                                        "subtext": "+ 1 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/371850/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "821686",
                                "name": "Zoca Diner",
                                "rating": {
                                    "value": "4.4",
                                    "count": 267,
                                    "countDescription": "267 Google ratings"
                                },
                                "costForTwo": "₹1400 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2024-09-02T13:40:19.996",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2024/9/2/4b63b414-156c-43e0-8944-2cc912a60813_Screenshot20240902190650ca4e5ef38da24f66b119513d35ca5658.PNG"
                                }],
                                "highlights": ["Reservation available", "Parking available", "Free wifi", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "2.2 km",
                                    "landmarkName": "Unity One Mall",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Unity One Mall, Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 50% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "50% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 50% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 50
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSPECIALS",
                                        "description": " 10% off with GIRFSPECIALS + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSPECIALS"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 4,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 50% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 4 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSPECIALS",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/821686/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "656327",
                                "name": "Miraco Proudly vegetarian",
                                "rating": {
                                    "value": "4.8",
                                    "count": 965,
                                    "countDescription": "965 Google ratings"
                                },
                                "costForTwo": "₹1300 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Paschim Vihar",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2024-04-06T09:15:50.266",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2024/4/6/09d8c637-7750-4668-a16b-551306b1abe0_DSC0243210bbf41559bff4fcaad829f4fe8e41e29.JPG"
                                }],
                                "highlights": ["Parking available", "Free wifi", "SwiggyPay accepted", "Pure veg"],
                                "locationInfo": {
                                    "distanceString": "5.1 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Paschim Vihar, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 30% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "30% OFF",
                                        "description": "FLAT 30% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 30
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=88f4974f-1c88-42cf-87cc-89a6a71f72a6~~adtrid=928a1889-5589-4c0b-ba93-9995c9dd8e91~~adgrpid=88f4974f-1c88-42cf-87cc-89a6a71f72a6#ag1~~cndid=656327~~bp=QjTAfjFIdnzF8e6lEq0N4no4Yvta8EmXrFkNMwseWVCjWC3q09XQHAdUv8bKUWXYO8Fa1xL1cffrQvyL5+sf9EEvYwr8~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226894~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=4594.2827~~collid=116084",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 30% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vegClassifier": "VEG_CLASSIFIER_VEG",
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/656327/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "307466",
                                "name": "Mosaic - Crowne Plaza Rohini",
                                "rating": {
                                    "value": "4.4",
                                    "count": 1257,
                                    "countDescription": "1K+ Google ratings"
                                },
                                "costForTwo": "₹3000 for two",
                                "cuisines": ["Chinese", "Continental"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2023-01-15T21:00:14.125",
                                    "name": "ambience",
                                    "url": "v1673816415/c107452669db828a6a32b97383de4804.jpg"
                                }],
                                "highlights": ["Parking available", "Valet parking", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "2.3 km",
                                    "landmarkName": "Crown Plaza",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Crown Plaza, Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 25% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "25% OFF",
                                        "description": "FLAT 25% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 25
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFBFAST100",
                                        "description": " 10% off with GIRFBFAST100 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFBFAST100"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 25% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFBFAST100",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/307466/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "345700",
                                "name": "Spice Art - Crowne Plaza",
                                "rating": {
                                    "value": "4.4",
                                    "count": 915,
                                    "countDescription": "915 Google ratings"
                                },
                                "costForTwo": "₹3500 for two",
                                "cuisines": ["Mughlai", "North Indian"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2023-01-15T21:00:12.845",
                                    "name": "ambience",
                                    "url": "v1673816414/1c41eee29677d84b5c570e82edd4cbd6.jpg"
                                }],
                                "highlights": ["Parking available", "Valet parking", "Smoking area", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "2.4 km",
                                    "landmarkName": "Crown Plaza",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Crown Plaza, Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 25% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "25% OFF",
                                        "description": "FLAT 25% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 25
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 25% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/345700/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "597584",
                                "name": "Themis Barbeque House",
                                "rating": {
                                    "value": "4.1",
                                    "count": 5182,
                                    "countDescription": "5K+ Google ratings"
                                },
                                "costForTwo": "₹1800 for two",
                                "cuisines": ["Continental", "North Indian"],
                                "locality": "Netaji Subhash Place",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-08-18T05:01:33.886",
                                    "name": "ambience",
                                    "url": "v1660798896/ui6ktlqr4wlyk5ihnuwl.jpg"
                                }],
                                "highlights": ["Alcohol served", "Parking available", "Free wifi", "Smoking area", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "6.5 km",
                                    "landmarkName": "Aggarwal Millenium Tower",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Aggarwal Millenium Tower, Netaji Subhash Place, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 25% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "25% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 25% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 25
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=67414c54-fd6a-47fe-8095-2a9e1b2c863c~~adtrid=701ca4e5-96d2-4b46-87a6-df11de000c0f~~adgrpid=67414c54-fd6a-47fe-8095-2a9e1b2c863c#ag1~~cndid=597584~~bp=pH1nXdTYzbIL58qWdbKCtmtw/M/tC1zJGNE1MlxIbTa+lZjUEsLbYaHypoEuv9ULV+crgGbmhIQYuD2JlWlO5ACxZk33~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226894~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=4706.9336~~collid=116084",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 25% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "mediaStyle": {
                                    "aspectRatio": 1.7778
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/597584/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }],
                        "style": {},
                        "collectionId": "116084"
                    }
                },
                "ctaDetail": {
                    "textCta": {
                        "link": "swiggydiners://collectiondetails/105702",
                        "text": "SEE ALL",
                        "type": "DEEPLINK"
                    }
                }
            }, {
                "tabId": "topStealDeals",
                "layout": {
                    "rows": 1,
                    "columns": 10,
                    "widgetPadding": {},
                    "containerStyle": {
                        "containerPadding": {}
                    },
                    "scrollBar": {},
                    "displayStyle": "FULL_BLEED"
                },
                "stackedDetails": {
                    "dineoutRestaurants": {
                        "restaurants": [{
                            "info": {
                                "id": "5471",
                                "name": "Wok In The Clouds",
                                "rating": {
                                    "value": "4.1",
                                    "count": 230,
                                    "countDescription": "230 Google ratings"
                                },
                                "costForTwo": "₹1000 for two",
                                "cuisines": ["Italian", "North Indian"],
                                "locality": "Rajouri Garden",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-08-26T20:34:15.561",
                                    "name": "ambience",
                                    "url": "v1661546057/ogigrgdvhzjbculm57uh.jpg"
                                }],
                                "highlights": ["Parking available", "Valet parking", "Free wifi", "Smoking area", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "9.2 km",
                                    "landmarkName": "BK Dutta Market",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "BK Dutta Market, Rajouri Garden, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 30% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "30% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 30% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 30
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=e99ab9b8-695f-4afe-9f3d-38e4da77ca0d~~adtrid=79a76d90-0a3d-4a7e-bc93-27675e84e98e~~adgrpid=e99ab9b8-695f-4afe-9f3d-38e4da77ca0d#ag1~~cndid=5471~~bp=99U5Tyi+EYf8BT6PtJREdEj4+tGp4o7bS0v93P70SBO//qaZt1xVJatSuUAe/8w3bHY+Hes0G05+7Lf3BjMcqSRDmCf3~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226777~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=6521.0693~~collid=116082",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 30% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/5471/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "601182",
                                "name": "Tim Hortons",
                                "rating": {
                                    "value": "4.6",
                                    "count": 1223,
                                    "countDescription": "1K+ Google ratings"
                                },
                                "costForTwo": "₹800 for two",
                                "cuisines": ["Beverages", "Fast Food"],
                                "locality": "Punjabi Bagh",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2023-01-03T10:06:53.683",
                                    "url": "v1682317457/ea4a26733fdc06e8517ca7d15508c35c.jpg"
                                }],
                                "highlights": ["Parking available", "Free wifi", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "7.1 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Punjabi Bagh, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFBFAST100",
                                        "description": " 10% off with GIRFBFAST100 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFBFAST100"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 1,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 1 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFBFAST100",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/601182/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "7859",
                                "name": "Wok In The Clouds",
                                "rating": {
                                    "value": "4.1",
                                    "count": 752,
                                    "countDescription": "752 Google ratings"
                                },
                                "costForTwo": "₹1000 for two",
                                "cuisines": ["Chinese", "Thai"],
                                "locality": "Punjabi Bagh",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-08-18T20:30:54.923",
                                    "name": "ambience",
                                    "url": "v1660854657/qbujbg0bttygdargxgvp.jpg"
                                }],
                                "highlights": ["Alcohol served", "Parking available", "Valet parking", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "7.7 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Punjabi Bagh, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 30% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "30% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 30% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 30
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 30% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/7859/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "5681",
                                "name": "Berco's - If You Love Chinese",
                                "rating": {
                                    "value": "4.2",
                                    "count": 1987,
                                    "countDescription": "1K+ Google ratings"
                                },
                                "costForTwo": "₹1300 for two",
                                "cuisines": ["Chinese", "Thai"],
                                "locality": "Janakpuri",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2023-07-24T09:44:32.937",
                                    "url": "v1690191874/bdfca065555ef8a73dac0befab649e1a.jpg"
                                }],
                                "highlights": ["Alcohol served", "Parking available", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "9.1 km",
                                    "landmarkName": "Janak Place District Centre",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Janak Place District Centre, Janakpuri, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSPECIALS",
                                        "description": " 10% off with GIRFSPECIALS + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSPECIALS"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=dda99ef1-b7e5-4dd1-b48e-dfc9a6801e11~~adtrid=df08556a-f434-4ebd-90e3-5472eef5565c~~adgrpid=dda99ef1-b7e5-4dd1-b48e-dfc9a6801e11#ag1~~cndid=5681~~bp=Dlt0MsqGACoenfrBkW0q8neMrLlJsP66EQpMjde33IBQlnOkgJWTkB7OyYFIlw3++uR0on8DXaE8XYRbl54VLGQzqdkG~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226777~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=8482.598~~collid=116082",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSPECIALS",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/5681/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "441917",
                                "name": "Suravie Live it Up",
                                "rating": {
                                    "value": "3.9",
                                    "count": 273,
                                    "countDescription": "273 Google ratings"
                                },
                                "costForTwo": "₹1100 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Netaji Subhash Place",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-10-13T23:05:09.009",
                                    "name": "ambience",
                                    "url": "v1665702311/almk08u8wmq0fypquluu.jpg"
                                }],
                                "highlights": ["Alcohol served", "Parking available", "Valet parking", "Free wifi", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "6.2 km",
                                    "landmarkName": "Pacific Mall",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Pacific Mall, Netaji Subhash Place, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 50% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "50% OFF",
                                        "description": "FLAT 50% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 50
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 50% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/441917/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "5682",
                                "name": "Berco's - If You Love Chinese",
                                "rating": {
                                    "value": "4.1",
                                    "count": 1014,
                                    "countDescription": "1K+ Google ratings"
                                },
                                "costForTwo": "₹1300 for two",
                                "cuisines": ["Chinese", "Thai"],
                                "locality": "Rajouri Garden",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2023-07-14T10:47:06.995",
                                    "url": "v1689331628/51ded6fe7bf4f248a73e2edbdf1407d0.jpg"
                                }],
                                "highlights": ["Parking available", "Free wifi", "Smoking area", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "8.9 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Rajouri Garden, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSPECIALS",
                                        "description": " 10% off with GIRFSPECIALS + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSPECIALS"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSPECIALS",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/5682/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "22702",
                                "name": "Berco's - If You Love Chinese",
                                "rating": {
                                    "value": "4.0",
                                    "count": 963,
                                    "countDescription": "963 Google ratings"
                                },
                                "costForTwo": "₹1300 for two",
                                "cuisines": ["Chinese", "Thai"],
                                "locality": "East Patel Nagar",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-08-29T21:06:36.405",
                                    "name": "ambience",
                                    "url": "v1661807198/jaao2habfpb1u71tgecq.jpg"
                                }],
                                "highlights": ["SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "11.7 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "East Patel Nagar, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSPECIALS",
                                        "description": " 10% off with GIRFSPECIALS + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSPECIALS"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=a1745ab3-03dd-4c04-a1bb-af3681fcbb12~~adtrid=a2c0e7e2-0357-4995-9842-9c1a8e80ad10~~adgrpid=a1745ab3-03dd-4c04-a1bb-af3681fcbb12#ag1~~cndid=22702~~bp=eXFTw78xky6vp81oB85xbGSwJ2Ikc+nxVDfRwWqahhndHbBkL5nExEEyZbo+MD5TbqJIo/qhTzed7m1UHs51OkWiOU/L~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226778~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=9285.142~~collid=116082",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSPECIALS",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/22702/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "997932",
                                "name": "Edna Lounge",
                                "rating": {
                                    "value": "4.2",
                                    "count": 611,
                                    "countDescription": "611 Google ratings"
                                },
                                "costForTwo": "₹1800 for two",
                                "cuisines": ["Indian", "European"],
                                "locality": "Greater Kailash - 2",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2025-02-08T15:11:34.016",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2025/2/8/efda6394-6fa0-4258-bdd3-9090466635b4_16e54efa160794a4e99bb3d153add73ff.JPG"
                                }],
                                "highlights": ["Alcohol served", "Reservation available", "Parking available", "Smoking area", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "29.8 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Greater Kailash - 2, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 35% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "35% OFF",
                                        "description": "FLAT 35% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 35
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }, {
                                        "logoCtx": {
                                            "text": "Free Mocktail",
                                            "logo": "dineout/rx-card/highlights/drink2.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 35% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }, {
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/drink2.png"
                                    },
                                    "title": "Free Mocktail",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/997932/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "731499",
                                "name": "China Bistro",
                                "rating": {
                                    "value": "4.4",
                                    "count": 78,
                                    "countDescription": "78 Google ratings"
                                },
                                "costForTwo": "₹1800 for two",
                                "cuisines": ["Japanese", "Korean"],
                                "locality": "Saket",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2023-06-26T15:25:46.042",
                                    "url": "v1687793147/3588b9a009307b3c277af6910625033a.jpg"
                                }],
                                "highlights": ["SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "28.7 km",
                                    "landmarkName": "Select Citywalk Mall",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Select Citywalk Mall, Saket, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 30% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "30% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 30% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 30
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 6,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 30% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 6 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/731499/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "998260",
                                "name": "Shishi",
                                "rating": {
                                    "value": "4.9",
                                    "count": 48,
                                    "countDescription": "48 Google ratings"
                                },
                                "costForTwo": "₹1800 for two",
                                "cuisines": ["Continental", "Italian"],
                                "locality": "Rajinder Nagar",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2025-01-11T05:48:56.125",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2025/1/11/c996568b-3055-4610-b877-34e141256b00_image1276e065c2d3c4365adaabd8863ac8d4d.JPG"
                                }],
                                "highlights": ["Alcohol served", "Reservation available", "Parking available", "Smoking area", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "13.4 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Rajinder Nagar, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 35% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "35% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 35% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 35
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 4,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 35% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 4 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/998260/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }],
                        "style": {},
                        "collectionId": "116082"
                    }
                },
                "ctaDetail": {
                    "textCta": {
                        "link": "swiggydiners://collectiondetails/105595?tags=layout_dineout_event_exprience",
                        "text": "DINERSONE_COLLECTION_DETAIL",
                        "type": "DEEPLINK"
                    }
                }
            }, {
                "tabId": "topRated",
                "layout": {
                    "rows": 1,
                    "columns": 10,
                    "widgetPadding": {},
                    "containerStyle": {
                        "containerPadding": {}
                    },
                    "scrollBar": {},
                    "displayStyle": "FULL_BLEED"
                },
                "stackedDetails": {
                    "dineoutRestaurants": {
                        "restaurants": [{
                            "info": {
                                "id": "431797",
                                "name": "Kocktails & Kurries",
                                "rating": {
                                    "value": "4.6",
                                    "count": 36,
                                    "countDescription": "36 Google ratings"
                                },
                                "costForTwo": "₹900 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Pitampura",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2024-07-20T06:15:23.468",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2024/7/20/8b06068c-0cc1-4d0b-afe8-af629bed0b86_image28f74fcbfabaa942ef9a07016faabc7065.JPG"
                                }],
                                "highlights": ["SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "2.3 km",
                                    "landmarkName": "Community Centre",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Community Centre, Pitampura, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 30% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "30% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 30% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 30
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 4,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }, {
                                        "logoCtx": {
                                            "text": "Free Mocktail",
                                            "logo": "dineout/rx-card/highlights/drink2.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=a744038e-26bc-45f5-b635-586a6559d0e9~~adtrid=3ec71228-c42c-4059-af66-dee2625f63a4~~adgrpid=a744038e-26bc-45f5-b635-586a6559d0e9#ag1~~cndid=431797~~bp=And9kfj2aKEoWpS4Oap5ujtU2YvjUoZQjyp2A+DZWJPxFLssb79tHlHGMJJQP/7F1jlCU/VZ3pyu2VAwRdeoJ4GMeK3S~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226894~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=1898.7502~~collid=116083",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 30% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 4 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }, {
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/drink2.png"
                                    },
                                    "title": "Free Mocktail",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/431797/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "638153",
                                "name": "Pizzallo",
                                "rating": {
                                    "value": "3.6",
                                    "count": 124,
                                    "countDescription": "124 Google ratings"
                                },
                                "costForTwo": "₹500 for two",
                                "cuisines": ["Pizza", "Fast Food"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-11-11T21:00:47.116",
                                    "name": "dish",
                                    "url": "v1668200449/vxjltt7k9yy6t5khuhvz.jpg"
                                }],
                                "highlights": ["Parking available", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "0.6 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSAVE150",
                                        "description": " 10% off with GIRFSAVE150 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSAVE150"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSAVE150",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/638153/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "45689",
                                "name": "Cakello",
                                "rating": {
                                    "value": "5.0",
                                    "countDescription": "1 Google ratings"
                                },
                                "costForTwo": "₹500 for two",
                                "cuisines": ["Desserts", "Pizza"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-11-13T20:32:40.490",
                                    "name": "dish",
                                    "url": "v1668371562/nppfwbszcsvprm56qp9r.jpg"
                                }],
                                "highlights": ["Parking available", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "0.7 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSAVE150",
                                        "description": " 10% off with GIRFSAVE150 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSAVE150"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSAVE150",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/45689/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "816534",
                                "name": "Kohu",
                                "rating": {
                                    "value": "4.1",
                                    "count": 177,
                                    "countDescription": "177 Google ratings"
                                },
                                "costForTwo": "₹2000 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Punjabi Bagh",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2024-01-20T08:51:07.838",
                                    "url": "v1705740669/68d48b76bc6220fcb6a15a0fdad46be8.jpg"
                                }],
                                "highlights": ["Alcohol served", "Reservation available", "Parking available", "Free wifi", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "7.2 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Punjabi Bagh, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 40% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "40% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 40% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 40
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }, {
                                        "logoCtx": {
                                            "text": "Free Dessert",
                                            "logo": "dineout/free_desert.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=9cb5dc00-66a3-4855-88f5-18fc3241204d~~adtrid=9b496699-95d9-4c5d-a6ab-c25f75313093~~adgrpid=9cb5dc00-66a3-4855-88f5-18fc3241204d#ag1~~cndid=816534~~bp=qyZ9Z5hxryl+K68wTR2NXw9yipMylUMSNJfIU2P7NlA01UDQFDAoyIqoU+menRxOfr45B2zMXwtBT/TC83XR/QhpjsVI~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226894~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=4563.545~~collid=116083",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 40% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }, {
                                    "logo": {
                                        "logo": "dineout/free_desert.png"
                                    },
                                    "title": "Free Dessert",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/816534/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "14605",
                                "name": "Pizzallo Hot",
                                "rating": {
                                    "value": "--",
                                    "countDescription": "too few ratings"
                                },
                                "costForTwo": "₹400 for two",
                                "cuisines": ["Pizza", "Fast Food"],
                                "locality": "Burari",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-11-10T09:54:18.861",
                                    "name": "dish",
                                    "url": "v1668074060/gega6szxxpmhwd1ucsh0.webp"
                                }],
                                "highlights": ["SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "0.8 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Burari, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSAVE150",
                                        "description": " 10% off with GIRFSAVE150 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSAVE150"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSAVE150",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/14605/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "1002896",
                                "name": "Happy Plate",
                                "rating": {
                                    "value": "4.9",
                                    "count": 32,
                                    "countDescription": "32 Google ratings"
                                },
                                "costForTwo": "₹700 for two",
                                "cuisines": ["Chinese", "Street Food"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2024-12-05T07:32:32.039",
                                    "description": "Ambience ",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2024/12/5/30f80d85-7d49-4680-85ee-e4d59bf941b6_image14f8656de344c549988bd1d342c256c699.JPG"
                                }],
                                "highlights": ["Parking available", "Free wifi", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "0.9 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 10% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% OFF",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSAVE150",
                                        "description": " 10% off with GIRFSAVE150 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSAVE150"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 1,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 10% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 1 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSAVE150",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/1002896/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "656327",
                                "name": "Miraco Proudly vegetarian",
                                "rating": {
                                    "value": "4.8",
                                    "count": 965,
                                    "countDescription": "965 Google ratings"
                                },
                                "costForTwo": "₹1300 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Paschim Vihar",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2024-04-06T09:15:50.266",
                                    "url": "DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2024/4/6/09d8c637-7750-4668-a16b-551306b1abe0_DSC0243210bbf41559bff4fcaad829f4fe8e41e29.JPG"
                                }],
                                "highlights": ["Parking available", "Free wifi", "SwiggyPay accepted", "Pure veg"],
                                "locationInfo": {
                                    "distanceString": "5.1 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Paschim Vihar, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 30% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "30% OFF",
                                        "description": "FLAT 30% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 30
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=88f4974f-1c88-42cf-87cc-89a6a71f72a6~~adtrid=da69d68e-1ba3-4125-92a1-fe69af762619~~adgrpid=88f4974f-1c88-42cf-87cc-89a6a71f72a6#ag1~~cndid=656327~~bp=1GVU6Nz3+Mo+k6xcS9eTeAbQRG6sTVBa9K2VPXPERuYyw169tsHbMz9lYejpFJyQd7CnhZMakoT1P2vBDgZWl3NpDvuL~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226894~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=4594.2827~~collid=116083",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 30% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vegClassifier": "VEG_CLASSIFIER_VEG",
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/656327/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "637431",
                                "name": "Cakello",
                                "rating": {
                                    "value": "4.0",
                                    "count": 17527,
                                    "countDescription": "17K+ Google ratings"
                                },
                                "costForTwo": "₹500 for two",
                                "cuisines": ["Desserts", "Fast Food"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-11-10T10:07:27.333",
                                    "url": "v1668074848/xsk9esl1jiwv5felmgm1.jpg"
                                }],
                                "highlights": ["Parking available", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "0.9 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSAVE150",
                                        "description": " 10% off with GIRFSAVE150 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSAVE150"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSAVE150",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/637431/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "760878",
                                "name": "Happy Bites",
                                "rating": {
                                    "value": "5.0",
                                    "countDescription": "1 Google ratings"
                                },
                                "costForTwo": "₹500 for two",
                                "cuisines": ["Chinese", "North Indian"],
                                "locality": "Rohini",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2023-09-01T10:28:40.553",
                                    "url": "v1693564122/f487c054ac812169647ce924fb53d79f.webp"
                                }],
                                "highlights": ["Reservation available", "Parking available", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "0.9 km",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Rohini, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 20% OFF",
                                            "offerLogo": {},
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "Pre-Book",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "10% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 10% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "20% OFF",
                                        "description": "FLAT 20% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_PRE_BOOK",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "Pre-Book",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 20
                                        }
                                    }],
                                    "infos": [{
                                        "header": "Get extra 10% off using GIRFSAVE150",
                                        "description": " 10% off with GIRFSAVE150 + Up to 10% bank offers",
                                        "coupon": {
                                            "code": "GIRFSAVE150"
                                        },
                                        "otherLogoContext": {
                                            "logo": "OFFER_LOGO"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "offerCount": 2,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 20% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 2 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    },
                                    "couponOffer": {
                                        "title": "Get extra 10% off using GIRFSAVE150",
                                        "style": {
                                            "textColour": "primary_accent"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/760878/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }, {
                            "info": {
                                "id": "597584",
                                "name": "Themis Barbeque House",
                                "rating": {
                                    "value": "4.1",
                                    "count": 5182,
                                    "countDescription": "5K+ Google ratings"
                                },
                                "costForTwo": "₹1800 for two",
                                "cuisines": ["Continental", "North Indian"],
                                "locality": "Netaji Subhash Place",
                                "mediaFiles": [{
                                    "type": "IMAGE",
                                    "id": "2022-08-18T05:01:33.886",
                                    "name": "ambience",
                                    "url": "v1660798896/ui6ktlqr4wlyk5ihnuwl.jpg"
                                }],
                                "highlights": ["Alcohol served", "Parking available", "Free wifi", "Smoking area", "SwiggyPay accepted"],
                                "locationInfo": {
                                    "distanceString": "6.5 km",
                                    "landmarkName": "Aggarwal Millenium Tower",
                                    "city": {
                                        "name": "Delhi"
                                    },
                                    "formattedAddress": "Aggarwal Millenium Tower, Netaji Subhash Place, Delhi"
                                },
                                "offerInfoV2": {
                                    "otherOffers": {
                                        "logo": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "offers": [{
                                            "header": "FLAT 25% OFF",
                                            "offerLogo": {},
                                            "type": "GIRF",
                                            "subType": "Total bill",
                                            "availability": "STACKED_WIDGET_AVAILABILITY_AVAILABLE_TODAY",
                                            "dealCategory": "GIRF",
                                            "availabilityDescription": "Available today"
                                        }]
                                    }
                                },
                                "vendorOffer": {
                                    "info": {
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "15% Off",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 15% OFF",
                                        "isOfferApplicableNow": true,
                                        "tnc": ["Discount on this restaurant is applicable throughout the day for you.", "You can claim this discount on any bill amount. You can pay up to Rs. 3,00,000 per transaction via Swiggy Dineout at a restaurant.", "You get a flat discount on your bill amount with no upper limit.", "This offer cannot be clubbed with an in-house offer or offers from other platforms", "The offer's availability on National/Public Holidays is as per the restaurant's discretion", "The restaurant may levy Service charge/Entry fees as per its discretion", "The discount may not be applicable on Combos, Meal, Beverages, MRP Products, Beer Buckets, Bottled Drinks, Hookah/Seesha, Discounted platters/Thalis, Buffets, as per Catch items and special menus' as per the restaurant's discretion.", "Any items ordered that are not included in the offer will be billed separately.", "Menu prices and items may change without prior notice.", "Weekend and weekdays offer might differ as per restaurant’s discretion."],
                                        "offerType": "OFFER_TYPE_V2_REGULAR",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "TODAY’S \nDISCOUNT",
                                        "type": "FLAT",
                                        "title": "25% OFF",
                                        "subtitle": "on total bill",
                                        "description": "FLAT 25% OFF",
                                        "isOfferApplicableNow": true,
                                        "offerType": "OFFER_TYPE_V2_GIRF",
                                        "offerSubType": "OFFER_SUB_TYPE_TOTAL_BILL",
                                        "availability": "OFFER_AVAILABILITY_AVAILABLE_TODAY",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/dineout/preOffer.png"
                                        },
                                        "dealCategory": "GIRF",
                                        "availabilityDescription": "Available today",
                                        "offersLogoV2": [{
                                            "logo": "dineout/rx-card/OFFER.png",
                                            "type": "LOGO_TYPE_RX_TILE"
                                        }, {
                                            "logo": "dineout/search/as/Offers.png",
                                            "type": "LOGO_TYPE_SEARCH_SUGGESTION"
                                        }, {
                                            "type": "LOGO_TYPE_PAY_BILL"
                                        }],
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 25
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with HDFC Bank Credit Card",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 3,
                                    "offerHighlights": [{
                                        "logoCtx": {
                                            "text": "Table booking",
                                            "logo": "dineout/rx-card/highlights/book.png"
                                        }
                                    }]
                                },
                                "customerOffer": {
                                    "info": {
                                        "description": "+ Up to 10% bank offers",
                                        "otherLogoContext": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1679057464/portal/m/dineout/offer_icon_1.png"
                                        },
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    },
                                    "loyaltyInfo": {
                                        "cta": {},
                                        "offerDetail": {
                                            "type": "FLAT",
                                            "title": "₹150 Off",
                                            "subtitle": "above ₹1500",
                                            "description": " ₹150 off",
                                            "logoContext": {
                                                "text": "with",
                                                "logo": "ONE"
                                            },
                                            "coupon": {
                                                "availableCouponCount": 2
                                            },
                                            "otherLogoContext": {
                                                "logo": "OFFER_LOGO"
                                            },
                                            "discountInfo": {
                                                "discountType": "DISCOUNT_TYPE_FLAT",
                                                "discountValue": 150
                                            }
                                        },
                                        "oneBenefit": {
                                            "logo": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/v1669906275/dineout/one_benefits.png"
                                        }
                                    },
                                    "otherOffersInfo": [{
                                        "header": "ADDITIONAL OFFERS",
                                        "type": "CASHBACK",
                                        "title": "10%*",
                                        "description": "10% cashback",
                                        "logoContext": {},
                                        "tnc": ["Valid only on Swiggy HDFC Bank Credit Card", "Applicable on a minimum net transaction value of ₹100", "Monthly cashback limit of ₹1500 on Swiggy spends", "Cashback will be processed in the next statement cycle", "Other T&Cs may apply"],
                                        "coupon": {},
                                        "adjoiningSubtext": "Above ₹100",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 10
                                        }
                                    }],
                                    "infos": [{
                                        "description": "Up to 10% off with bank offers",
                                        "discountInfo": {
                                            "discountType": "DISCOUNT_TYPE_PERCENTAGE",
                                            "discountValue": 15
                                        }
                                    }],
                                    "offerCount": 1
                                },
                                "isPaymentAccepted": true,
                                "promoted": true,
                                "adTrackingId": "cid=67414c54-fd6a-47fe-8095-2a9e1b2c863c~~adtrid=6f7d2064-ead9-47a6-93d3-3aeac23a5b4a~~adgrpid=67414c54-fd6a-47fe-8095-2a9e1b2c863c#ag1~~cndid=597584~~bp=EL/da5c5X9N/3/ooPVMtAqiSCWMaHaEpmd7iZX16qcvt+Vo/xwR/9Do0MqAbZwCPtFh2OVdcqzbFgxsrz0uKhsotERLi~~mp=SWIGGY_IN~~bl=DINEOUT~~st=~~srvts=1741846226894~~plid=6063bb22-c5fd-4da9-ad5a-97d86b61ddf4~~zoneid=218~~kw=~~lmd=4706.9336~~collid=116083",
                                "offerInfoV3": {
                                    "offerLogo": {
                                        "logo": "dineout/rx-card/OFFER.png"
                                    },
                                    "vendorOffer": {
                                        "title": "Flat 25% off",
                                        "subtitle": "on pre-booking",
                                        "subtext": "+ 3 more",
                                        "style": {
                                            "textColour": "text_color_highest_emphasis_inverse",
                                            "bgColour": "positive"
                                        },
                                        "subtextStyle": {}
                                    }
                                },
                                "ribbon": [{
                                    "text": "GIRF SPECIAL",
                                    "style": {
                                        "textColour": "text_color_highest_emphasis_inverse",
                                        "gradientStyle": {
                                            "colours": ["#FF2647", "#F6AF0E"]
                                        }
                                    }
                                }],
                                "vendorHighlights": [{
                                    "logo": {
                                        "logo": "dineout/rx-card/highlights/book.png"
                                    },
                                    "title": "Table booking",
                                    "style": {
                                        "textColour": "text_color_med_emphasis",
                                        "bgColour": "background_button_tertiary_low"
                                    }
                                }]
                            },
                            "cta": {
                                "link": "https://www.swiggy.com/restaurants/597584/dineout",
                                "text": "DINERSONE_REST_DETAIL",
                                "type": "DEEPLINK"
                            }
                        }],
                        "style": {},
                        "collectionId": "116083"
                    }
                },
                "ctaDetail": {
                    "textCta": {
                        "link": "swiggydiners://collectiondetails/99837?tags=layout_dineout_girf_deals",
                        "text": "See all",
                        "type": "DEEPLINK"
                    }
                }
            }],
            "tabStyle": {
                "tabType": "TAB_TYPE_TEXT"
            }
        }
    }
