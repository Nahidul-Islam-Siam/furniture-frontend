"use client";

import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Col,
  Empty,
  Input,
  Row,
  Select,
  Space,
  Typography,
  Upload,
  message,
} from "antd";
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  DeleteOutlined,
  PlusOutlined,
  SaveOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import {
  useGetSettingPageQuery,
  useUpdateSettingPageMutation,
} from "@/redux/service/settingsApi";
import { uploadImageToCloudinary } from "@/lib/cloudinaryUpload";
import {
  CompletedProjectItem,
  DEFAULT_COMPLETED_PROJECTS,
  PROJECT_CATEGORIES,
  parseCompletedProjects,
} from "@/lib/completedProjectsConfig";

const { Title, Text } = Typography;
const { TextArea } = Input;

export function CompletedProjectsSettingsTab() {
  const { data: dbProjects } = useGetSettingPageQuery("completed-projects");
  const [updateSettingPage, { isLoading: isSaving }] =
    useUpdateSettingPageMutation();

  const [projects, setProjects] = useState<CompletedProjectItem[]>(
    DEFAULT_COMPLETED_PROJECTS
  );
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  useEffect(() => {
    if (dbProjects?.data?.htmlContent) {
      setProjects(parseCompletedProjects(dbProjects.data.htmlContent));
    }
  }, [dbProjects]);

  const handleAddProject = () => {
    const newItem: CompletedProjectItem = {
      id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: "",
      category: PROJECT_CATEGORIES[0],
      location: "",
      clientName: "",
      completedDate: "",
      description: "",
      images: [],
    };
    setProjects((prev) => [newItem, ...prev]);
  };

  const updateProject = (id: string, patch: Partial<CompletedProjectItem>) => {
    setProjects((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const removeProject = (id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  };

  const moveProject = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= projects.length) return;
    const next = [...projects];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    setProjects(next);
  };

  const handleUploadImage = async (projectId: string, file: File) => {
    try {
      setUploadingId(projectId);
      const res = await uploadImageToCloudinary(file);
      const url = typeof res === "string" ? res : (res as any)?.url || (res as any)?.secure_url || "";
      if (url) {
        setProjects((prev) =>
          prev.map((item) =>
            item.id === projectId
              ? { ...item, images: [...item.images, url] }
              : item
          )
        );
        message.success("Project image uploaded!");
      }
    } catch (err: any) {
      message.error(err?.message || "Failed to upload project image");
    } finally {
      setUploadingId(null);
    }
    return false;
  };

  const handleSave = async () => {
    const valid = projects.filter((p) => p.title.trim().length > 0);
    if (valid.length !== projects.length) {
      message.warning("Please enter a title for every project (or remove empty ones).");
      return;
    }

    try {
      await updateSettingPage({
        slug: "completed-projects",
        data: {
          title: "Completed Projects Showcase",
          htmlContent: JSON.stringify(valid),
          isPublished: true,
        },
      }).unwrap();
      message.success("Completed Projects saved & published!");
    } catch (err: any) {
      message.error(err?.data?.message || "Failed to save Completed Projects");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <Title level={5} style={{ margin: 0 }}>
            Completed Projects Showcase
          </Title>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Upload completed gates, railings, ceilings, and custom furniture projects for the{" "}
            <code>/projects</code> page.
          </Text>
        </div>
        <Space>
          <Button
            icon={<PlusOutlined />}
            onClick={handleAddProject}
            className="rounded-lg"
          >
            Add Project
          </Button>
          <Button
            type="primary"
            icon={<SaveOutlined />}
            loading={isSaving}
            onClick={handleSave}
            className="rounded-lg"
          >
            Save &amp; Publish
          </Button>
        </Space>
      </div>

      {projects.length === 0 ? (
        <Card className="rounded-xl">
          <Empty description="No completed projects added yet. Click 'Add Project' to upload your first project." />
        </Card>
      ) : (
        <div className="space-y-4">
          {projects.map((project, idx) => (
            <Card
              key={project.id}
              size="small"
              className="rounded-xl border border-slate-200"
              title={
                <span className="font-semibold text-sm">
                  Project #{idx + 1} {project.title ? `— ${project.title}` : ""}
                </span>
              }
              extra={
                <Space size="small">
                  <Button
                    size="small"
                    icon={<ArrowUpOutlined />}
                    disabled={idx === 0}
                    onClick={() => moveProject(idx, -1)}
                  />
                  <Button
                    size="small"
                    icon={<ArrowDownOutlined />}
                    disabled={idx === projects.length - 1}
                    onClick={() => moveProject(idx, 1)}
                  />
                  <Button
                    size="small"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => removeProject(project.id)}
                  />
                </Space>
              }
            >
              <Row gutter={[12, 12]}>
                <Col xs={24} md={12}>
                  <Text strong style={{ fontSize: 12 }}>
                    Project Title *
                  </Text>
                  <Input
                    placeholder="e.g. Duplex Villa Laser-Cut Main Gate — Gulshan 2"
                    value={project.title}
                    onChange={(e) =>
                      updateProject(project.id, { title: e.target.value })
                    }
                    className="mt-1"
                  />
                </Col>
                <Col xs={24} sm={12} md={6}>
                  <Text strong style={{ fontSize: 12 }}>
                    Category
                  </Text>
                  <Select
                    value={project.category}
                    onChange={(val) =>
                      updateProject(project.id, { category: val })
                    }
                    style={{ width: "100%" }}
                    className="mt-1"
                    options={PROJECT_CATEGORIES.map((c) => ({
                      label: c,
                      value: c,
                    }))}
                  />
                </Col>
                <Col xs={24} sm={12} md={6}>
                  <Text strong style={{ fontSize: 12 }}>
                    Location
                  </Text>
                  <Input
                    placeholder="e.g. Uttara, Dhaka"
                    value={project.location}
                    onChange={(e) =>
                      updateProject(project.id, { location: e.target.value })
                    }
                    className="mt-1"
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <Text strong style={{ fontSize: 12 }}>
                    Client / Site Name (Optional)
                  </Text>
                  <Input
                    placeholder="e.g. Skyview Residence / Private Client"
                    value={project.clientName}
                    onChange={(e) =>
                      updateProject(project.id, { clientName: e.target.value })
                    }
                    className="mt-1"
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <Text strong style={{ fontSize: 12 }}>
                    Completion Date / Year (Optional)
                  </Text>
                  <Input
                    placeholder="e.g. December 2026"
                    value={project.completedDate}
                    onChange={(e) =>
                      updateProject(project.id, {
                        completedDate: e.target.value,
                      })
                    }
                    className="mt-1"
                  />
                </Col>
                <Col xs={24}>
                  <Text strong style={{ fontSize: 12 }}>
                    Description &amp; Specifications
                  </Text>
                  <TextArea
                    rows={2}
                    placeholder="Material thickness, powder-coated finish, dimensions, installation summary..."
                    value={project.description}
                    onChange={(e) =>
                      updateProject(project.id, { description: e.target.value })
                    }
                    className="mt-1"
                  />
                </Col>
                <Col xs={24}>
                  <div className="flex items-center justify-between mb-2">
                    <Text strong style={{ fontSize: 12 }}>
                      Project Photos ({project.images.length})
                    </Text>
                    <Upload
                      accept="image/*"
                      showUploadList={false}
                      beforeUpload={(file) =>
                        handleUploadImage(project.id, file)
                      }
                    >
                      <Button
                        size="small"
                        icon={<UploadOutlined />}
                        loading={uploadingId === project.id}
                      >
                        Upload Photo
                      </Button>
                    </Upload>
                  </div>

                  {project.images.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.images.map((imgUrl, imgIdx) => (
                        <div
                          key={imgIdx}
                          className="relative w-24 h-24 rounded-lg overflow-hidden border border-slate-200 bg-slate-50"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={imgUrl}
                            alt={`${project.title || "Project"} ${imgIdx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateProject(project.id, {
                                images: project.images.filter(
                                  (_, i) => i !== imgIdx
                                ),
                              })
                            }
                            className="absolute top-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </Col>
              </Row>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
