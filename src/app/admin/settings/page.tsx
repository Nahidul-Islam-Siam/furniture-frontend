"use client";

import React, { useState, useEffect } from "react";
import {
  Card,
  Tabs,
  Form,
  Input,
  Button,
  Typography,
  Space,
  Row,
  Col,
  Avatar,
  message,
  Upload,
  Tag,
  Divider,
  InputNumber,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  FileTextOutlined,
  InfoCircleOutlined,
  SaveOutlined,
  UploadOutlined,
  DeleteOutlined,
  ShopOutlined,
  SafetyCertificateOutlined,
  CheckCircleOutlined,
  CloudUploadOutlined,
  CarOutlined,
  PictureOutlined,
  PlusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { NavbarMenuSettingsTab } from "@/components/admin/NavbarMenuSettingsTab";
import { CompletedProjectsSettingsTab } from "@/components/admin/CompletedProjectsSettingsTab";
import { useAppDispatch, useAppSelector } from "@/redux";
import { useChangePasswordMutation } from "@/redux/service/auth/authApi";
import {
  useGetUserQuery,
  useUpdateUserProfileMutation,
} from "@/redux/service/profileData";
import {
  useGetPrivacyPolicyQuery,
  useUpdatePrivacyPolicyMutation,
  useGetTermsAndConditionsQuery,
  useUpdateTermsAndConditionsMutation,
  useGetAboutUsQuery,
  useUpdateAboutUsMutation,
  useGetSettingPageQuery,
  useUpdateSettingPageMutation,
} from "@/redux/service/settingsApi";
import {
  updateUserAvatar,
  updateUserProfileData,
} from "@/redux/features/auth";
import { RichTextEditor } from "@/components/ui/RichTextEditor";
import {
  getStoreContent,
  saveStoreContent,
  DEFAULT_STORE_CONTENT,
} from "@/lib/storeContent";
import { uploadImageToCloudinary } from "@/lib/cloudinaryUpload";
import {
  HeroSlideItem,
  DEFAULT_HERO_SLIDES,
  parseHeroSlides,
} from "@/lib/heroSlides";

const { Title, Text, Paragraph } = Typography;

export default function AdminSettingsPage() {
  const dispatch = useAppDispatch();
  const { user, accessToken } = useAppSelector((state) => state.auth);

  // Forms
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [storeInfoForm] = Form.useForm();
  const [aboutForm] = Form.useForm();
  const [privacyForm] = Form.useForm();
  const [termsForm] = Form.useForm();
  const [warrantyForm] = Form.useForm();

  // Avatar state
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isRemovingAvatar, setIsRemovingAvatar] = useState(false);

  // Content states for Rich Editors
  const [aboutText, setAboutText] = useState("");
  const [privacyText, setPrivacyText] = useState("");
  const [termsText, setTermsText] = useState("");
  const [warrantyText, setWarrantyText] = useState("");

  // RTK Query hooks
  const [changePassword, { isLoading: isChangingPassword }] =
    useChangePasswordMutation();
  const [updateUserProfile, { isLoading: isUpdatingProfile }] =
    useUpdateUserProfileMutation();

  // Settings mutations
  const [updatePrivacyPolicy, { isLoading: isSavingPrivacy }] =
    useUpdatePrivacyPolicyMutation();
  const [updateTermsAndConditions, { isLoading: isSavingTerms }] =
    useUpdateTermsAndConditionsMutation();
  const [updateAboutUs, { isLoading: isSavingAbout }] = useUpdateAboutUsMutation();
  const [updateSettingPage, { isLoading: isSavingWarranty }] =
    useUpdateSettingPageMutation();

  // Live queries from MongoDB
  const { data: dbUser } = useGetUserQuery();
  const { data: dbPrivacy } = useGetPrivacyPolicyQuery();
  const { data: dbTerms } = useGetTermsAndConditionsQuery();
  const { data: dbAbout } = useGetAboutUsQuery();
  const { data: dbWarranty } = useGetSettingPageQuery("warranty-policy");
  const { data: dbDelivery } = useGetSettingPageQuery("delivery-charges");
  const { data: dbHeroSlides } = useGetSettingPageQuery("hero-slides");

  const [heroSlides, setHeroSlides] = useState<HeroSlideItem[]>(DEFAULT_HERO_SLIDES);
  const [isSavingHeroSlides, setIsSavingHeroSlides] = useState(false);
  const [uploadingSlideIdx, setUploadingSlideIdx] = useState<number | null>(null);

  useEffect(() => {
    if (dbHeroSlides?.data?.htmlContent) {
      setHeroSlides(parseHeroSlides(dbHeroSlides.data.htmlContent));
    }
  }, [dbHeroSlides]);

  const handleHeroSlideChange = (
    idx: number,
    field: keyof HeroSlideItem,
    value: string
  ) => {
    setHeroSlides((prev) =>
      prev.map((slide, i) => (i === idx ? { ...slide, [field]: value } : slide))
    );
  };

  const handleHeroSlideImageUpload = async (idx: number, file: File) => {
    setUploadingSlideIdx(idx);
    try {
      const res = await uploadImageToCloudinary(file);
      handleHeroSlideChange(idx, "image", res.url);
      message.success(`Slide ${idx + 1} image uploaded!`);
    } catch (err: any) {
      message.error(err?.message || "Failed to upload slide image");
    } finally {
      setUploadingSlideIdx(null);
    }
  };

  const handleAddHeroSlide = () => {
    setHeroSlides((prev) => [
      ...prev,
      {
        id: `slide-${Date.now()}`,
        image: "/images/catalog/doors/ufd25-royal-arch-main-gate.jpg",
        alt: "Unique Engineering & Furniture Banner",
        titleLead: "Custom CNC",
        titleAccent: "Craftsmanship",
        subtitle: "Built to Exact Specifications",
        ctaHref: "/collections",
        ctaLabel: "Shop Now",
      },
    ]);
  };

  const handleMoveHeroSlide = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= heroSlides.length) return;
    setHeroSlides((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(idx, 1);
      copy.splice(target, 0, moved);
      return copy;
    });
  };

  const handleRemoveHeroSlide = (idx: number) => {
    if (heroSlides.length <= 1) {
      message.warning("At least 1 hero slide is required.");
      return;
    }
    setHeroSlides((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSaveHeroSlides = async () => {
    setIsSavingHeroSlides(true);
    try {
      await updateSettingPage({
        slug: "hero-slides",
        data: {
          title: "Hero Banner Slides",
          htmlContent: JSON.stringify(heroSlides),
          isPublished: true,
        },
      }).unwrap();
      message.success("Hero banner slides published to homepage!");
    } catch (err: any) {
      message.error(err?.data?.message || "Failed to save hero slides");
    } finally {
      setIsSavingHeroSlides(false);
    }
  };

  const [deliveryForm] = Form.useForm();
  const [isSavingDelivery, setIsSavingDelivery] = useState(false);

  useEffect(() => {
    if (dbDelivery?.data?.htmlContent) {
      try {
        const parsed = JSON.parse(dbDelivery.data.htmlContent);
        deliveryForm.setFieldsValue({
          inside_dhaka: parsed.inside_dhaka ?? 150,
          sub_dhaka: parsed.sub_dhaka ?? 200,
          outside_dhaka: parsed.outside_dhaka ?? 350,
        });
      } catch {}
    } else {
      deliveryForm.setFieldsValue({
        inside_dhaka: 150,
        sub_dhaka: 200,
        outside_dhaka: 350,
      });
    }
  }, [dbDelivery, deliveryForm]);

  const handleSaveDelivery = async (values: {
    inside_dhaka: number;
    sub_dhaka: number;
    outside_dhaka: number;
  }) => {
    setIsSavingDelivery(true);
    try {
      await updateSettingPage({
        slug: "delivery-charges",
        data: {
          title: "Global Delivery Charges",
          htmlContent: JSON.stringify({
            inside_dhaka: Number(values.inside_dhaka ?? 150),
            sub_dhaka: Number(values.sub_dhaka ?? 200),
            outside_dhaka: Number(values.outside_dhaka ?? 350),
          }),
          isPublished: true,
        },
      }).unwrap();
      message.success("Delivery charges updated across checkout!");
    } catch (err: any) {
      message.error(err?.data?.message || "Failed to update delivery charges");
    } finally {
      setIsSavingDelivery(false);
    }
  };

  // Load saved settings on mount
  useEffect(() => {
    const savedProfile =
      getStoreContent<typeof DEFAULT_STORE_CONTENT.adminProfile>("adminProfile");
    const savedStoreInfo =
      getStoreContent<typeof DEFAULT_STORE_CONTENT.storeInfo>("storeInfo");
    const savedAbout = getStoreContent<string>("aboutText");
    const savedPrivacy = getStoreContent<string>("privacyText");
    const savedTerms = getStoreContent<string>("termsText");
    const savedWarranty = getStoreContent<string>("warrantyText");

    // Profile init
    profileForm.setFieldsValue({
      fullName: user?.name || savedProfile.fullName,
      email: user?.email || savedProfile.email,
      phone: savedProfile.phone,
      designation: savedProfile.designation,
    });
    setAvatarUrl(savedProfile.avatar || "");

    // Store Info init
    storeInfoForm.setFieldsValue(savedStoreInfo);

    // Legal / Content init
    setAboutText(savedAbout);
    aboutForm.setFieldsValue({ aboutText: savedAbout });

    setPrivacyText(savedPrivacy);
    privacyForm.setFieldsValue({ privacyText: savedPrivacy });

    setTermsText(savedTerms);
    termsForm.setFieldsValue({ termsText: savedTerms });

    setWarrantyText(savedWarranty);
    warrantyForm.setFieldsValue({ warrantyText: savedWarranty });
  }, [user]);

  // Sync with MongoDB user data
  useEffect(() => {
    if (dbUser?.data) {
      const u = dbUser.data;
      profileForm.setFieldsValue({
        fullName: u.name,
        email: u.email,
        phone: u.phone || "",
      });
      if (u.avatar?.url) {
        setAvatarUrl(u.avatar.url);
        const currentProfile = getStoreContent<any>("adminProfile");
        saveStoreContent("adminProfile", { ...currentProfile, avatar: u.avatar.url });
      }
    }
  }, [dbUser]);

  // Sync with MongoDB Settings content
  useEffect(() => {
    if (dbPrivacy?.data?.htmlContent) {
      setPrivacyText(dbPrivacy.data.htmlContent);
      saveStoreContent("privacyText", dbPrivacy.data.htmlContent);
    }
  }, [dbPrivacy]);

  useEffect(() => {
    if (dbTerms?.data?.htmlContent) {
      setTermsText(dbTerms.data.htmlContent);
      saveStoreContent("termsText", dbTerms.data.htmlContent);
    }
  }, [dbTerms]);

  useEffect(() => {
    if (dbAbout?.data?.htmlContent) {
      setAboutText(dbAbout.data.htmlContent);
      saveStoreContent("aboutText", dbAbout.data.htmlContent);
    }
  }, [dbAbout]);

  useEffect(() => {
    if (dbWarranty?.data?.htmlContent) {
      setWarrantyText(dbWarranty.data.htmlContent);
      saveStoreContent("warrantyText", dbWarranty.data.htmlContent);
    }
  }, [dbWarranty]);

  // Avatar upload handler directly to Cloudinary + DB persistence
  const handleAvatarUpload = async (file: File) => {
    setIsUploadingAvatar(true);
    message.loading({
      content: "Uploading profile photo...",
      key: "avatar_upload_msg",
    });

    try {
      // 1. Upload to Cloudinary (backend with direct Cloudinary API fallback)
      const uploadResult = await uploadImageToCloudinary(
        file,
        accessToken || undefined
      );
      const uploadedUrl = uploadResult.url;

      if (!uploadedUrl) {
        throw new Error("Upload failed: No image URL returned");
      }

      // 2. Set local avatar state
      setAvatarUrl(uploadedUrl);

      // 3. Persist to MongoDB database
      try {
        await updateUserProfile({
          avatar: {
            url: uploadedUrl,
            publicId: uploadResult.publicId || "",
          },
        }).unwrap();
      } catch (dbErr) {
        console.warn("User profile DB sync:", dbErr);
      }

      // 4. Update Redux store
      dispatch(updateUserAvatar(uploadedUrl));

      // 5. Save in local store content sync
      const currentProfile = getStoreContent<any>("adminProfile");
      saveStoreContent("adminProfile", {
        ...currentProfile,
        avatar: uploadedUrl,
      });

      message.success({
        content: "Profile photo updated successfully!",
        key: "avatar_upload_msg",
        duration: 3,
      });
    } catch (err: any) {
      console.error("Avatar upload failure:", err);
      message.error({
        content: err?.message || "Failed to upload photo. Please try again.",
        key: "avatar_upload_msg",
      });
    } finally {
      setIsUploadingAvatar(false);
    }
    return false;
  };

  const handleRemoveAvatar = async () => {
    setIsRemovingAvatar(true);
    try {
      await updateUserProfile({
        avatar: { url: "", publicId: "" },
      }).unwrap();
      setAvatarUrl("");
      dispatch(updateUserAvatar(""));
      const currentProfile = getStoreContent<any>("adminProfile");
      saveStoreContent("adminProfile", { ...currentProfile, avatar: "" });
      message.info("Profile photo removed");
    } catch {
      message.error("Failed to remove profile photo");
    } finally {
      setIsRemovingAvatar(false);
    }
  };

  const handleProfileSave = async (values: any) => {
    try {
      await updateUserProfile({
        name: values.fullName,
        phone: values.phone,
        avatar: avatarUrl ? { url: avatarUrl } : undefined,
      }).unwrap();

      dispatch(
        updateUserProfileData({
          name: values.fullName,
          phone: values.phone,
          avatar: avatarUrl,
        })
      );
    } catch (dbErr) {
      console.warn("DB profile sync:", dbErr);
    }

    const updated = {
      ...values,
      avatar: avatarUrl,
    };
    saveStoreContent("adminProfile", updated);
    message.success("Profile updated successfully!");
  };

  const handleStoreInfoSave = (values: any) => {
    saveStoreContent("storeInfo", values);
    message.success("Store contact information updated successfully!");
  };

  const handlePasswordSave = async (values: any) => {
    if (values.newPassword !== values.confirmPassword) {
      message.error("New password and confirm password do not match!");
      return;
    }
    try {
      await changePassword({
        oldPassword: values.currentPassword,
        newPassword: values.newPassword,
      }).unwrap();
      passwordForm.resetFields();
      message.success("Password updated successfully!");
    } catch (err: any) {
      message.error(
        err?.data?.message ||
          "Failed to change password. Verify your current password."
      );
    }
  };

  const handleSaveAbout = async () => {
    try {
      await updateAboutUs({
        title: "About Us",
        htmlContent: aboutText,
        isPublished: true,
      }).unwrap();
    } catch (err) {
      console.warn("DB about sync:", err);
    }
    saveStoreContent("aboutText", aboutText);
    message.success("About Us story published successfully!");
  };

  const handleSavePrivacy = async () => {
    try {
      await updatePrivacyPolicy({
        title: "Privacy Policy",
        htmlContent: privacyText,
        isPublished: true,
      }).unwrap();
    } catch (err) {
      console.warn("DB privacy sync:", err);
    }
    saveStoreContent("privacyText", privacyText);
    message.success("Privacy Policy published successfully!");
  };

  const handleSaveTerms = async () => {
    try {
      await updateTermsAndConditions({
        title: "Terms of Service",
        htmlContent: termsText,
        isPublished: true,
      }).unwrap();
    } catch (err) {
      console.warn("DB terms sync:", err);
    }
    saveStoreContent("termsText", termsText);
    message.success("Terms of Service published successfully!");
  };

  const handleSaveWarranty = async () => {
    try {
      await updateSettingPage({
        slug: "warranty-policy",
        data: {
          title: "5-Year Warranty Policy",
          htmlContent: warrantyText,
          isPublished: true,
        },
      }).unwrap();
    } catch (err) {
      console.warn("DB warranty sync:", err);
    }
    saveStoreContent("warrantyText", warrantyText);
    message.success("Warranty Policy published successfully!");
  };

  // 1. Profile Tab with Photo Upload
  const profileTab = (
    <Card bordered={false} className="shadow-sm rounded-xl">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          marginBottom: 32,
          flexWrap: "wrap",
        }}
      >
        <div style={{ position: "relative" }}>
          <Avatar
            size={88}
            src={avatarUrl || undefined}
            icon={!avatarUrl ? <UserOutlined /> : undefined}
            style={{
              backgroundColor: "#09090b",
              fontSize: 32,
              border: "3px solid #e07548",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            {!avatarUrl && (user?.name ? user.name[0].toUpperCase() : "A")}
          </Avatar>
        </div>

        <div style={{ flex: 1, minWidth: 240 }}>
          <Title level={4} style={{ margin: 0, fontWeight: 700 }}>
            {profileForm.getFieldValue("fullName") ||
              user?.name ||
              "Administrator"}
          </Title>
          <Text type="secondary">{user?.email || "admin@furniture.com"}</Text>
          <div
            style={{
              marginTop: 6,
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <Tag color="orange" style={{ fontWeight: 600 }}>
              Super Administrator
            </Tag>
            <Tag color="green" icon={<CheckCircleOutlined />}>
              Active & Verified
            </Tag>
          </div>

          {/* Photo Actions */}
          <div
            style={{
              marginTop: 12,
              display: "flex",
              gap: 10,
              alignItems: "center",
            }}
          >
            <Upload
              beforeUpload={handleAvatarUpload}
              showUploadList={false}
              accept="image/*"
            >
              <Button
                icon={<UploadOutlined />}
                size="small"
                loading={isUploadingAvatar}
              >
                {avatarUrl ? "Change Photo" : "Upload Photo"}
              </Button>
            </Upload>

            {avatarUrl && (
              <Button
                danger
                size="small"
                icon={<DeleteOutlined />}
                loading={isRemovingAvatar}
                disabled={isUploadingAvatar || isRemovingAvatar}
                onClick={handleRemoveAvatar}
              >
                {isRemovingAvatar ? "Removing..." : "Remove"}
              </Button>
            )}
          </div>
        </div>
      </div>

      <Divider style={{ margin: "20px 0" }} />

      <Form
        form={profileForm}
        layout="vertical"
        onFinish={handleProfileSave}
        style={{ maxWidth: 640 }}
      >
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="fullName"
              label="Full Name"
              rules={[{ required: true, message: "Please enter your full name" }]}
            >
              <Input placeholder="Enter your full name" size="large" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item name="designation" label="Admin Role / Designation">
              <Input
                placeholder="e.g. Principal Store Administrator"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="email"
              label="Admin Email Address"
              rules={[
                {
                  required: true,
                  type: "email",
                  message: "Please enter valid email",
                },
              ]}
            >
              <Input placeholder="Enter email" size="large" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item name="phone" label="Official Phone / Mobile">
              <Input placeholder="+880 1700-009947" size="large" />
            </Form.Item>
          </Col>
        </Row>

        <Button
          type="primary"
          htmlType="submit"
          icon={<SaveOutlined />}
          size="large"
          loading={isUpdatingProfile}
          style={{ background: "#09090b", marginTop: 8 }}
        >
          Save Profile & Photo
        </Button>
      </Form>    
    </Card>
  );

  // 2. Store Info & Contact Settings
  const storeInfoTab = (
    <Card bordered={false} className="shadow-sm rounded-xl">
      <Paragraph type="secondary" style={{ marginBottom: 24 }}>
        Configure the public contact details, official hotline, Banani showroom
        address, and operating hours shown in the header, footer, and invoices.
      </Paragraph>

      <Form
        form={storeInfoForm}
        layout="vertical"
        onFinish={handleStoreInfoSave}
        style={{ maxWidth: 700 }}
      >
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="storeName"
              label="Store Brand Name"
              rules={[{ required: true }]}
            >
              <Input placeholder="Unique Engineering & Furniture" size="large" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              name="email"
              label="Customer Support Email"
              rules={[{ required: true, type: "email" }]}
            >
              <Input placeholder="info@uniqueengineeringbd.com" size="large" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="hotline"
              label="Customer Service Hotline"
              rules={[{ required: true }]}
            >
              <Input placeholder="+880 1700-009947" size="large" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item name="whatsapp" label="WhatsApp Orders Number">
              <Input placeholder="+880 1700-009947" size="large" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="showroom"
          label="Physical Showroom Location"
          rules={[{ required: true }]}
        >
          <Input
            placeholder="GRID Experience Center, Level 4, Banani, Dhaka"
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="address"
          label="Registered Corporate / Warehouse Address"
          rules={[{ required: true }]}
        >
          <Input
            placeholder="Plot 42, Road 11, Block D, Banani, Dhaka 1213"
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="workingHours"
          label="Showroom Operating Hours"
          rules={[{ required: true }]}
        >
          <Input
            placeholder="Saturday - Thursday: 10:00 AM - 8:30 PM"
            size="large"
          />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          icon={<SaveOutlined />}
          size="large"
          style={{ background: "#09090b", marginTop: 8 }}
        >
          Save Store Information
        </Button>
      </Form>
    </Card>
  );

  // 3. Privacy Policy Tab with Rich Text Editor
  const privacyTab = (
    <Card bordered={false} className="shadow-sm rounded-xl">
      <div style={{ marginBottom: 18 }}>
        <Title level={4} style={{ margin: 0 }}>
          Privacy Policy & Customer Data Charter
        </Title>
        <Text type="secondary">
          Use the full React Rich Text Editor to format sections, bullet points,
          payment encryption clauses, and customer rights. Changes are saved to
          the database and published live.
        </Text>
      </div>

      <div style={{ marginBottom: 20 }}>
        <RichTextEditor
          value={privacyText}
          onChange={(val) => setPrivacyText(val)}
          placeholder="Enter Privacy Policy guidelines and legal clauses..."
          minHeight={320}
        />
      </div>

      <Button
        type="primary"
        onClick={handleSavePrivacy}
        icon={<SaveOutlined />}
        size="large"
        loading={isSavingPrivacy}
        style={{ background: "#09090b" }}
      >
        Publish Privacy Policy
      </Button>
    </Card>
  );

  // 4. Terms & Conditions Tab with Rich Text Editor
  const termsTab = (
    <Card bordered={false} className="shadow-sm rounded-xl">
      <div style={{ marginBottom: 18 }}>
        <Title level={4} style={{ margin: 0 }}>
          Terms of Service & Sales Agreement
        </Title>
        <Text type="secondary">
          Define contract-grade purchasing terms, delivery timelines, assembly
          agreements, and order cancellation policies. Changes are saved to the
          database and published live.
        </Text>
      </div>

      <div style={{ marginBottom: 20 }}>
        <RichTextEditor
          value={termsText}
          onChange={(val) => setTermsText(val)}
          placeholder="Enter Terms and Conditions clauses..."
          minHeight={320}
        />
      </div>

      <Button
        type="primary"
        onClick={handleSaveTerms}
        icon={<SaveOutlined />}
        size="large"
        loading={isSavingTerms}
        style={{ background: "#09090b" }}
      >
        Publish Terms of Service
      </Button>
    </Card>
  );

  // 5. About Us Tab with Rich Text Editor
  const aboutTab = (
    <Card bordered={false} className="shadow-sm rounded-xl">
      <div style={{ marginBottom: 18 }}>
        <Title level={4} style={{ margin: 0 }}>
          About Us Brand Story
        </Title>
        <Text type="secondary">
          Craft your company background, Steelcase partnership, Banani showroom
          introduction, and engineering standards. Changes are saved to the
          database and published live.
        </Text>
      </div>

      <div style={{ marginBottom: 20 }}>
        <RichTextEditor
          value={aboutText}
          onChange={(val) => setAboutText(val)}
          placeholder="Write your company background and design philosophy..."
          minHeight={320}
        />
      </div>

      <Button
        type="primary"
        onClick={handleSaveAbout}
        icon={<SaveOutlined />}
        size="large"
        loading={isSavingAbout}
        style={{ background: "#09090b" }}
      >
        Publish About Us Story
      </Button>
    </Card>
  );

  // 6. Warranty & Return Policy Tab with Rich Text Editor
  const warrantyTab = (
    <Card bordered={false} className="shadow-sm rounded-xl">
      <div style={{ marginBottom: 18 }}>
        <Title level={4} style={{ margin: 0 }}>
          5-Year Warranty & 7-Day Return Guarantee
        </Title>
        <Text type="secondary">
          Outline official manufacturer warranty coverage windows for desks,
          ergonomic chairs, and Dhaka technician inspection. Changes are saved to
          the database and published live.
        </Text>
      </div>

      <div style={{ marginBottom: 20 }}>
        <RichTextEditor
          value={warrantyText}
          onChange={(val) => setWarrantyText(val)}
          placeholder="Specify 5-Year warranty rules and replacement guarantees..."
          minHeight={320}
        />
      </div>

      <Button
        type="primary"
        onClick={handleSaveWarranty}
        icon={<SaveOutlined />}
        size="large"
        loading={isSavingWarranty}
        style={{ background: "#09090b" }}
      >
        Publish Warranty & Return Policy
      </Button>
    </Card>
  );

  // 7. Change Password Tab
  const passwordTab = (
    <Card
      bordered={false}
      style={{ maxWidth: 580 }}
      className="shadow-sm rounded-xl"
    >
      <Paragraph type="secondary" style={{ marginBottom: 24 }}>
        Ensure your administrative portal uses a strong password to protect store
        operations, customer data, and payment orders.
      </Paragraph>

      <Form
        form={passwordForm}
        layout="vertical"
        onFinish={handlePasswordSave}
      >
        <Form.Item
          name="currentPassword"
          label="Current Password"
          rules={[{ required: true, message: "Please enter current password" }]}
        >
          <Input.Password placeholder="Enter current password" size="large" />
        </Form.Item>

        <Form.Item
          name="newPassword"
          label="New Password"
          rules={[
            { required: true, min: 6, message: "Minimum 6 characters required" },
          ]}
        >
          <Input.Password
            placeholder="Enter new password (min 6 characters)"
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="confirmPassword"
          label="Confirm New Password"
          rules={[
            { required: true, message: "Please confirm your new password" },
          ]}
        >
          <Input.Password placeholder="Re-enter new password" size="large" />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          icon={<SaveOutlined />}
          size="large"
          loading={isChangingPassword}
          style={{ background: "#09090b", marginTop: 8 }}
        >
          Update Password in Database
        </Button>
      </Form>
    </Card>
  );

  const deliveryTab = (
    <Card className="shadow-xs rounded-2xl border border-slate-200/80">
      <div className="mb-6">
        <Title level={4} style={{ margin: 0 }}>
          Global Delivery Charge Configuration
        </Title>
        <Text type="secondary">
          Set default delivery fees for Inside Dhaka, Dhaka Suburbs, and Outside Dhaka. These rates automatically apply on the Checkout page (unless overridden per product).
        </Text>
      </div>
      <Form
        form={deliveryForm}
        layout="vertical"
        onFinish={handleSaveDelivery}
        style={{ maxWidth: 520 }}
      >
        <Form.Item
          name="inside_dhaka"
          label="Inside Dhaka Delivery Charge (BDT ৳)"
          rules={[{ required: true, message: "Please enter Inside Dhaka fee" }]}
        >
          <InputNumber min={0} size="large" style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item
          name="sub_dhaka"
          label="Dhaka Suburbs — Gazipur / Savar / Narayanganj (BDT ৳)"
          rules={[{ required: true, message: "Please enter Suburbs fee" }]}
        >
          <InputNumber min={0} size="large" style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item
          name="outside_dhaka"
          label="Outside Dhaka — All 64 Districts (BDT ৳)"
          rules={[{ required: true, message: "Please enter Outside Dhaka fee" }]}
        >
          <InputNumber min={0} size="large" style={{ width: "100%" }} />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          icon={<SaveOutlined />}
          size="large"
          loading={isSavingDelivery}
          style={{ background: "#09090b", marginTop: 8 }}
        >
          Save Delivery Charges
        </Button>
      </Form>
    </Card>
  );

  const heroSlidesTab = (
    <Card
      bordered={false}
      style={{
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <Title level={4} style={{ margin: 0 }}>
            Homepage Hero Slideshow (Nadia Furniture Style)
          </Title>
          <Text type="secondary">
            Upload different banner images for each slide, customize titles &amp; slogans, and reorder or add slides anytime.
          </Text>
        </div>
        <Space wrap>
          <Button
            icon={<PlusOutlined />}
            onClick={handleAddHeroSlide}
          >
            Add New Slide
          </Button>
          <Button
            onClick={() => setHeroSlides(DEFAULT_HERO_SLIDES)}
          >
            Reset Defaults
          </Button>
          <Button
            type="primary"
            icon={<SaveOutlined />}
            loading={isSavingHeroSlides}
            onClick={handleSaveHeroSlides}
          >
            Save &amp; Publish Slides
          </Button>
        </Space>
      </div>

      <Space direction="vertical" size={16} style={{ width: "100%" }}>
        {heroSlides.map((slide, idx) => (
          <Card
            key={slide.id || idx}
            size="small"
            title={`Slide #${idx + 1}: ${slide.titleLead} ${slide.titleAccent}`}
            extra={
              <Space size="small">
                <Button
                  size="small"
                  icon={<ArrowUpOutlined />}
                  disabled={idx === 0}
                  onClick={() => handleMoveHeroSlide(idx, -1)}
                />
                <Button
                  size="small"
                  icon={<ArrowDownOutlined />}
                  disabled={idx === heroSlides.length - 1}
                  onClick={() => handleMoveHeroSlide(idx, 1)}
                />
                <Button
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleRemoveHeroSlide(idx)}
                />
              </Space>
            }
            style={{ background: "#fafafa", borderRadius: 10 }}
          >
            <Row gutter={[16, 12]} align="middle">
              <Col xs={24} md={7}>
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 9",
                    borderRadius: 8,
                    overflow: "hidden",
                    border: "1px solid #e5e7eb",
                    background: "#111827",
                    marginBottom: 8,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image || "/images/image.png"}
                    alt={slide.alt || `Slide ${idx + 1}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <Upload
                  accept="image/*"
                  showUploadList={false}
                  beforeUpload={(file) => {
                    handleHeroSlideImageUpload(idx, file);
                    return false;
                  }}
                >
                  <Button
                    block
                    icon={<UploadOutlined />}
                    loading={uploadingSlideIdx === idx}
                  >
                    Upload New Photo
                  </Button>
                </Upload>
              </Col>

              <Col xs={24} md={17}>
                <Row gutter={[12, 12]}>
                  <Col xs={24}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Image URL (auto-filled when uploaded)
                    </Text>
                    <Input
                      value={slide.image}
                      onChange={(e) =>
                        handleHeroSlideChange(idx, "image", e.target.value)
                      }
                      placeholder="/images/catalog/doors/ufd25-royal-arch-main-gate.jpg"
                    />
                  </Col>
                  <Col xs={24} sm={12}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Headline Part 1 (White Text)
                    </Text>
                    <Input
                      value={slide.titleLead}
                      onChange={(e) =>
                        handleHeroSlideChange(idx, "titleLead", e.target.value)
                      }
                      placeholder="e.g. Engineering"
                    />
                  </Col>
                  <Col xs={24} sm={12}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Headline Part 2 (Blue Highlight)
                    </Text>
                    <Input
                      value={slide.titleAccent}
                      onChange={(e) =>
                        handleHeroSlideChange(idx, "titleAccent", e.target.value)
                      }
                      placeholder="e.g. Excellence"
                    />
                  </Col>
                  <Col xs={24}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Slogan / Subtitle
                    </Text>
                    <Input
                      value={slide.subtitle}
                      onChange={(e) =>
                        handleHeroSlideChange(idx, "subtitle", e.target.value)
                      }
                      placeholder="e.g. Crafted with Precision"
                    />
                  </Col>
                  <Col xs={24} sm={12}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Button Label
                    </Text>
                    <Input
                      value={slide.ctaLabel}
                      onChange={(e) =>
                        handleHeroSlideChange(idx, "ctaLabel", e.target.value)
                      }
                      placeholder="e.g. Shop Now"
                    />
                  </Col>
                  <Col xs={24} sm={12}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Button Link (e.g. /collections, /collections/door)
                    </Text>
                    <Input
                      value={slide.ctaHref}
                      onChange={(e) =>
                        handleHeroSlideChange(idx, "ctaHref", e.target.value)
                      }
                      placeholder="/collections"
                    />
                  </Col>
                </Row>
              </Col>
            </Row>
          </Card>
        ))}
      </Space>
    </Card>
  );

  const tabItems = [
    {
      key: "profile",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <UserOutlined />
          Admin Profile & Photo
        </span>
      ),
      children: profileTab,
    },
    {
      key: "store",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <ShopOutlined />
          Store & Hotline Info
        </span>
      ),
      children: storeInfoTab,
    },
    {
      key: "delivery",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <CarOutlined />
          Delivery Charges
        </span>
      ),
      children: deliveryTab,
    },
    {
      key: "hero-slides",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <PictureOutlined />
          Hero Banner Slides
        </span>
      ),
      children: heroSlidesTab,
    },
    {
      key: "navbar-menu",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <MenuOutlined />
          Navbar Menu
        </span>
      ),
      children: <NavbarMenuSettingsTab />,
    },
    {
      key: "completed-projects",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <PictureOutlined />
          Completed Projects
        </span>
      ),
      children: <CompletedProjectsSettingsTab />,
    },
    {
      key: "privacy",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <FileTextOutlined />
          Privacy Policy (Rich Editor)
        </span>
      ),
      children: privacyTab,
    },
    {
      key: "terms",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <FileTextOutlined />
          Terms of Service (Rich Editor)
        </span>
      ),
      children: termsTab,
    },
    {
      key: "about",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <InfoCircleOutlined />
          About Us (Rich Editor)
        </span>
      ),
      children: aboutTab,
    },
    {
      key: "warranty",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <SafetyCertificateOutlined />
          5-Year Warranty Policy (Rich Editor)
        </span>
      ),
      children: warrantyTab,
    },
    {
      key: "password",
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <LockOutlined />
          Security & Password
        </span>
      ),
      children: passwordTab,
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0, fontWeight: 700 }}>
          Store Settings & Legal Content Management
        </Title>
        <Text type="secondary">
          Upload administrator avatars to Cloudinary, manage store contact info,
          and publish rich formatted legal policies directly to the database.
        </Text>
      </div>

      <Tabs defaultActiveKey="profile" items={tabItems} size="large" />
    </div>
  );
}
