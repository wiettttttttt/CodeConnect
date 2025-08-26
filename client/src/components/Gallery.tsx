import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface GalleryImage {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  uploadedBy: string;
  createdAt: string;
}

export function Gallery() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    image: null as File | null,
  });

  const { data: images, isLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch("/api/gallery", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Upload failed");
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Image Uploaded!",
        description: "Your image has been submitted for approval.",
      });
      setUploadDialogOpen(false);
      setUploadForm({ title: "", description: "", image: null });
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
    },
    onError: () => {
      toast({
        title: "Upload Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.image || !uploadForm.title) {
      toast({
        title: "Missing Information",
        description: "Please provide both a title and select an image.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("image", uploadForm.image);
    formData.append("title", uploadForm.title);
    formData.append("description", uploadForm.description);

    uploadMutation.mutate(formData);
  };

  // Placeholder images for demonstration
  const placeholderImages = [
    {
      id: "1",
      title: "Christmas Convoy 2023",
      description: "Highway Kings convoy through Germany",
      imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      uploadedBy: "admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Loading Operations",
      description: "Professional cargo handling",
      imageUrl: "https://images.unsplash.com/photo-1566861535573-d071b4a2f6c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      uploadedBy: "admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: "3",
      title: "Driver Excellence",
      description: "Professional standards in action",
      imageUrl: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      uploadedBy: "admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: "4",
      title: "Bridge Crossing",
      description: "Scenic route through Europe",
      imageUrl: "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      uploadedBy: "admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: "5",
      title: "Night Operations",
      description: "24/7 professional service",
      imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      uploadedBy: "admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: "6",
      title: "Alpine Challenge",
      description: "Conquering mountain passes",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      uploadedBy: "admin",
      createdAt: new Date().toISOString(),
    },
  ];

  const displayImages = images && images.length > 0 ? images : placeholderImages;

  return (
    <section id="gallery" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Gallery</h2>
          <p className="text-xl text-muted-foreground">Screenshots and convoy memories from our professional drivers</p>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-muted rounded-xl h-64 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayImages.map((image) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-xl bg-card border border-border"
                data-testid={`gallery-image-${image.id}`}
              >
                <img
                  src={image.imageUrl}
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="text-white font-semibold">{image.title}</h4>
                  {image.description && (
                    <p className="text-gray-200 text-sm">{image.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          {isAuthenticated ? (
            <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0"
                  data-testid="button-upload-dialog"
                >
                  <Upload className="mr-2" size={20} />
                  Upload Screenshot
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Upload Screenshot</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleUpload} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      placeholder="Screenshot title"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                      className="bg-input border-border"
                      required
                      data-testid="input-upload-title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description (Optional)</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your screenshot..."
                      value={uploadForm.description}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                      className="bg-input border-border"
                      data-testid="textarea-upload-description"
                    />
                  </div>
                  <div>
                    <Label htmlFor="image">Image File</Label>
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setUploadForm(prev => ({ 
                        ...prev, 
                        image: e.target.files?.[0] || null 
                      }))}
                      className="bg-input border-border"
                      required
                      data-testid="input-upload-file"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={uploadMutation.isPending}
                    className="w-full button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0"
                    data-testid="button-upload-submit"
                  >
                    {uploadMutation.isPending ? "Uploading..." : "Upload Image"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          ) : (
            <Button
              size="lg"
              onClick={() => window.location.href = "/api/login"}
              className="button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0"
              data-testid="button-login-to-upload"
            >
              <Upload className="mr-2" size={20} />
              Login to Upload Screenshots
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
