"use client";

import React, { useState, useEffect } from "react";
import {
  Card,
  Button,
  Input,
  Space,
  Typography,
  Row,
  Col,
  Upload,
  Collapse,
  Divider,
  Switch,
  message,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  SaveOutlined,
  UploadOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import {
  useGetSettingPageQuery,
  useUpdateSettingPageMutation,
} from "@/redux/service/settingsApi";
import { uploadImageToCloudinary } from "@/lib/cloudinaryUpload";
import {
  DEFAULT_NAVBAR_CONFIG,
  NavbarConfigData,
  parseNavbarConfig,
} from "@/lib/navbarConfig";

const { Title, Text } = Typography;

export function NavbarMenuSettingsTab() {
  const { data: dbNavbar } = useGetSettingPageQuery("navbar-menu");
  const [updateSettingPage, { isLoading: isSaving }] =
    useUpdateSettingPageMutation();

  const [config, setConfig] = useState<NavbarConfigData>(DEFAULT_NAVBAR_CONFIG);
  const [uploadingCardKey, setUploadingCardKey] = useState<string | null>(null);

  useEffect(() => {
    if (dbNavbar?.data?.htmlContent) {
      setConfig(parseNavbarConfig(dbNavbar.data.htmlContent));
    }
  }, [dbNavbar]);

  const handleSave = async () => {
    try {
      await updateSettingPage({
        slug: "navbar-menu",
        data: {
          title: "Navbar Menu Configuration",
          htmlContent: JSON.stringify(config),
          isPublished: true,
        },
      }).unwrap();
      message.success("Navbar menu updated & published!");
    } catch (err: any) {
      message.error(err?.data?.message || "Failed to save navbar menu");
    }
  };

  const updateMenuField = (
    menuIdx: number,
    field: "label" | "href",
    value: string
  ) => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.map((m, i) =>
        i === menuIdx ? { ...m, [field]: value } : m
      ),
    }));
  };

  const addMegaMenu = () => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: [
        ...prev.megaMenus,
        {
          key: `menu-${Date.now()}`,
          label: "New Category",
          href: "/collections",
          columns: [
            {
              heading: "Sub Categories",
              links: [{ label: "View All", href: "/collections" }],
            },
            {
              heading: "Featured",
              links: [{ label: "Custom Order", href: "/contact" }],
            },
          ],
          cards: [
            {
              title: "Featured Item",
              href: "/collections",
              image: "/images/catalog/doors/ufd25-royal-arch-main-gate.jpg",
            },
          ],
        },
      ],
    }));
  };

  const removeMegaMenu = (menuIdx: number) => {
    if (config.megaMenus.length <= 1) {
      message.warning("At least 1 top-level menu is required.");
      return;
    }
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.filter((_, i) => i !== menuIdx),
    }));
  };

  const moveMegaMenu = (menuIdx: number, dir: -1 | 1) => {
    const target = menuIdx + dir;
    if (target < 0 || target >= config.megaMenus.length) return;
    setConfig((prev) => {
      const next = [...prev.megaMenus];
      const [moved] = next.splice(menuIdx, 1);
      next.splice(target, 0, moved);
      return { ...prev, megaMenus: next };
    });
  };

  const updateColHeading = (menuIdx: number, colIdx: number, heading: string) => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.map((m, mi) =>
        mi !== menuIdx
          ? m
          : {
              ...m,
              columns: m.columns.map((c, ci) =>
                ci === colIdx ? { ...c, heading } : c
              ),
            }
      ),
    }));
  };

  const updateSubLink = (
    menuIdx: number,
    colIdx: number,
    linkIdx: number,
    field: "label" | "href",
    value: string
  ) => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.map((m, mi) =>
        mi !== menuIdx
          ? m
          : {
              ...m,
              columns: m.columns.map((c, ci) =>
                ci !== colIdx
                  ? c
                  : {
                      ...c,
                      links: c.links.map((l, li) =>
                        li === linkIdx ? { ...l, [field]: value } : l
                      ),
                    }
              ),
            }
      ),
    }));
  };

  const addSubLink = (menuIdx: number, colIdx: number) => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.map((m, mi) =>
        mi !== menuIdx
          ? m
          : {
              ...m,
              columns: m.columns.map((c, ci) =>
                ci !== colIdx
                  ? c
                  : {
                      ...c,
                      links: [...c.links, { label: "New Link", href: "/collections" }],
                    }
              ),
            }
      ),
    }));
  };

  const removeSubLink = (menuIdx: number, colIdx: number, linkIdx: number) => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.map((m, mi) =>
        mi !== menuIdx
          ? m
          : {
              ...m,
              columns: m.columns.map((c, ci) =>
                ci !== colIdx
                  ? c
                  : { ...c, links: c.links.filter((_, li) => li !== linkIdx) }
              ),
            }
      ),
    }));
  };

  const updateCard = (
    menuIdx: number,
    cardIdx: number,
    field: "title" | "href" | "image",
    value: string
  ) => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.map((m, mi) =>
        mi !== menuIdx
          ? m
          : {
              ...m,
              cards: m.cards.map((card, ci) =>
                ci === cardIdx ? { ...card, [field]: value } : card
              ),
            }
      ),
    }));
  };

  const addCard = (menuIdx: number) => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.map((m, mi) =>
        mi !== menuIdx
          ? m
          : {
              ...m,
              cards: [
                ...m.cards,
                {
                  title: "New Product Card",
                  href: "/collections",
                  image: "/images/catalog/benches/ufb29-steel-wood-table-bench-set.jpg",
                },
              ],
            }
      ),
    }));
  };

  const removeCard = (menuIdx: number, cardIdx: number) => {
    setConfig((prev) => ({
      ...prev,
      megaMenus: prev.megaMenus.map((m, mi) =>
        mi !== menuIdx
          ? m
          : { ...m, cards: m.cards.filter((_, ci) => ci !== cardIdx) }
      ),
    }));
  };

  const handleCardImageUpload = async (
    menuIdx: number,
    cardIdx: number,
    file: File
  ) => {
    const key = `${menuIdx}-${cardIdx}`;
    setUploadingCardKey(key);
    try {
      const res = await uploadImageToCloudinary(file);
      updateCard(menuIdx, cardIdx, "image", res.url);
      message.success("Card image uploaded!");
    } catch (err: any) {
      message.error(err?.message || "Image upload failed");
    } finally {
      setUploadingCardKey(null);
    }
  };

  return (
    <Card
      bordered={false}
      style={{ borderRadius: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.03)" }}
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
            Navbar Menu &amp; Mega-Menu Manager
          </Title>
          <Text type="secondary">
            Add, rename, reorder, or delete top navbar menus, dropdown links, and showcase product cards.
          </Text>
        </div>
        <Space wrap>
          <Button icon={<PlusOutlined />} onClick={addMegaMenu}>
            Add Top Menu
          </Button>
          <Button onClick={() => setConfig(DEFAULT_NAVBAR_CONFIG)}>
            Reset Defaults
          </Button>
          <Button
            type="primary"
            icon={<SaveOutlined />}
            loading={isSaving}
            onClick={handleSave}
          >
            Save &amp; Publish Navbar
          </Button>
        </Space>
      </div>

      <Collapse
        defaultActiveKey={[0]}
        items={config.megaMenus.map((menu, menuIdx) => ({
          key: menuIdx,
          label: (
            <span style={{ fontWeight: 600 }}>
              Menu #{menuIdx + 1}: {menu.label} ({menu.href})
            </span>
          ),
          extra: (
            <Space size="small" onClick={(e) => e.stopPropagation()}>
              <Button
                size="small"
                icon={<ArrowUpOutlined />}
                disabled={menuIdx === 0}
                onClick={() => moveMegaMenu(menuIdx, -1)}
              />
              <Button
                size="small"
                icon={<ArrowDownOutlined />}
                disabled={menuIdx === config.megaMenus.length - 1}
                onClick={() => moveMegaMenu(menuIdx, 1)}
              />
              <Button
                size="small"
                danger
                icon={<DeleteOutlined />}
                onClick={() => removeMegaMenu(menuIdx)}
              />
            </Space>
          ),
          children: (
            <Space direction="vertical" size={16} style={{ width: "100%" }}>
              <Row gutter={[12, 12]}>
                <Col xs={24} sm={12}>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Menu Title
                  </Text>
                  <Input
                    value={menu.label}
                    onChange={(e) =>
                      updateMenuField(menuIdx, "label", e.target.value)
                    }
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Click Link (e.g. /collections/door, /collections/benches-desks)
                  </Text>
                  <Input
                    value={menu.href}
                    onChange={(e) =>
                      updateMenuField(menuIdx, "href", e.target.value)
                    }
                  />
                </Col>
              </Row>

              <Divider style={{ margin: "8px 0" }}>Dropdown Link Columns</Divider>
              <Row gutter={[16, 16]}>
                {menu.columns.map((col, colIdx) => (
                  <Col xs={24} md={12} key={colIdx}>
                    <Card
                      size="small"
                      title={
                        <Input
                          size="small"
                          value={col.heading}
                          onChange={(e) =>
                            updateColHeading(menuIdx, colIdx, e.target.value)
                          }
                          placeholder="Column Heading"
                        />
                      }
                      extra={
                        <Button
                          size="small"
                          type="link"
                          icon={<PlusOutlined />}
                          onClick={() => addSubLink(menuIdx, colIdx)}
                        >
                          Add Link
                        </Button>
                      }
                    >
                      <Space direction="vertical" size={8} style={{ width: "100%" }}>
                        {col.links.map((link, linkIdx) => (
                          <div
                            key={linkIdx}
                            style={{ display: "flex", gap: 6, alignItems: "center" }}
                          >
                            <Input
                              size="small"
                              value={link.label}
                              placeholder="Label"
                              onChange={(e) =>
                                updateSubLink(
                                  menuIdx,
                                  colIdx,
                                  linkIdx,
                                  "label",
                                  e.target.value
                                )
                              }
                            />
                            <Input
                              size="small"
                              value={link.href}
                              placeholder="/collections/..."
                              onChange={(e) =>
                                updateSubLink(
                                  menuIdx,
                                  colIdx,
                                  linkIdx,
                                  "href",
                                  e.target.value
                                )
                              }
                            />
                            <Button
                              size="small"
                              danger
                              icon={<DeleteOutlined />}
                              onClick={() =>
                                removeSubLink(menuIdx, colIdx, linkIdx)
                              }
                            />
                          </div>
                        ))}
                      </Space>
                    </Card>
                  </Col>
                ))}
              </Row>

              <Divider style={{ margin: "8px 0" }}>
                Showcase Product Cards{" "}
                <Button
                  size="small"
                  type="link"
                  icon={<PlusOutlined />}
                  onClick={() => addCard(menuIdx)}
                >
                  Add Card
                </Button>
              </Divider>
              <Row gutter={[12, 12]}>
                {menu.cards.map((card, cardIdx) => (
                  <Col xs={24} sm={12} md={6} key={cardIdx}>
                    <Card
                      size="small"
                      extra={
                        <Button
                          size="small"
                          danger
                          type="text"
                          icon={<DeleteOutlined />}
                          onClick={() => removeCard(menuIdx, cardIdx)}
                        />
                      }
                      title={`Card #${cardIdx + 1}`}
                    >
                      <div
                        style={{
                          width: "100%",
                          aspectRatio: "4 / 3",
                          borderRadius: 6,
                          overflow: "hidden",
                          border: "1px solid #e5e7eb",
                          marginBottom: 8,
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.image || "/images/image.png"}
                          alt={card.title}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </div>
                      <Space direction="vertical" size={6} style={{ width: "100%" }}>
                        <Upload
                          accept="image/*"
                          showUploadList={false}
                          beforeUpload={(file) => {
                            handleCardImageUpload(menuIdx, cardIdx, file);
                            return false;
                          }}
                        >
                          <Button
                            size="small"
                            block
                            icon={<UploadOutlined />}
                            loading={uploadingCardKey === `${menuIdx}-${cardIdx}`}
                          >
                            Upload Photo
                          </Button>
                        </Upload>
                        <Input
                          size="small"
                          value={card.title}
                          placeholder="Card Title"
                          onChange={(e) =>
                            updateCard(menuIdx, cardIdx, "title", e.target.value)
                          }
                        />
                        <Input
                          size="small"
                          value={card.href}
                          placeholder="/products/slug or /collections/..."
                          onChange={(e) =>
                            updateCard(menuIdx, cardIdx, "href", e.target.value)
                          }
                        />
                      </Space>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Space>
          ),
        }))}
      />

      <Divider>Direct Top-Level Links (Right of Dropdowns)</Divider>
      <Space direction="vertical" size={10} style={{ width: "100%" }}>
        {config.extraLinks.map((extra, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Input
              style={{ maxWidth: 220 }}
              value={extra.label}
              placeholder="Link Label"
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  extraLinks: prev.extraLinks.map((item, i) =>
                    i === idx ? { ...item, label: e.target.value } : item
                  ),
                }))
              }
            />
            <Input
              style={{ maxWidth: 260 }}
              value={extra.href}
              placeholder="/about or /contact"
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  extraLinks: prev.extraLinks.map((item, i) =>
                    i === idx ? { ...item, href: e.target.value } : item
                  ),
                }))
              }
            />
            <Space size={4}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                Highlight:
              </Text>
              <Switch
                size="small"
                checked={Boolean(extra.highlight)}
                onChange={(checked) =>
                  setConfig((prev) => ({
                    ...prev,
                    extraLinks: prev.extraLinks.map((item, i) =>
                      i === idx ? { ...item, highlight: checked } : item
                    ),
                  }))
                }
              />
            </Space>
            <Button
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={() =>
                setConfig((prev) => ({
                  ...prev,
                  extraLinks: prev.extraLinks.filter((_, i) => i !== idx),
                }))
              }
            />
          </div>
        ))}
        <Button
          size="small"
          icon={<PlusOutlined />}
          onClick={() =>
            setConfig((prev) => ({
              ...prev,
              extraLinks: [
                ...prev.extraLinks,
                { label: "New Link", href: "/collections", highlight: false },
              ],
            }))
          }
        >
          Add Direct Link
        </Button>
      </Space>
    </Card>
  );
}
