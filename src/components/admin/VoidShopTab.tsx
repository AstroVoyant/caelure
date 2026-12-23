import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { 
  ShoppingBag, 
  Plus, 
  Trash2, 
  Loader2, 
  Edit2, 
  Package,
  FileText,
  Image as ImageIcon,
  GripVertical,
  Eye,
  EyeOff,
  ClipboardList,
  Settings,
  ExternalLink
} from 'lucide-react';
import { useMediaUpload } from '@/hooks/useMediaUpload';
import OrderManagement from './OrderManagement';
import PaymentLinksManager from './PaymentLinksManager';
import type { Profile } from '@/types/database';

interface Product {
  id: string;
  profile_id: string;
  name: string;
  description: string | null;
  price: number;
  currency: string;
  product_type: 'digital' | 'physical';
  image_url: string | null;
  file_url: string | null;
  is_active: boolean;
  is_featured: boolean;
  display_order: number;
  stock_quantity: number | null;
  created_at: string;
}

interface VoidShopTabProps {
  profile: Profile;
}

const VoidShopTab = ({ profile }: VoidShopTabProps) => {
  const navigate = useNavigate();
  const { uploadFile, uploading } = useMediaUpload();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [productType, setProductType] = useState<'digital' | 'physical'>('digital');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(true);
  const [stockQuantity, setStockQuantity] = useState<string>('');

  useEffect(() => {
    fetchProducts();
  }, [profile.id]);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('profile_id', profile.id)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setProducts(data as Product[]);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setCurrency('INR');
    setProductType('digital');
    setImageUrl(null);
    setFileUrl(null);
    setIsActive(true);
    setStockQuantity('');
    setEditingProduct(null);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description || '');
    setPrice(product.price.toString());
    setCurrency(product.currency);
    setProductType(product.product_type as 'digital' | 'physical');
    setImageUrl(product.image_url);
    setFileUrl(product.file_url);
    setIsActive(product.is_active);
    setStockQuantity(product.stock_quantity?.toString() || '');
    setShowForm(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = await uploadFile(file, 'backgrounds');
    if (url) {
      setImageUrl(url);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = await uploadFile(file, 'backgrounds');
    if (url) {
      setFileUrl(url);
    }
  };

  const handleSubmit = async () => {
    if (!name.trim() || !price) {
      toast({ title: 'Please fill in required fields', variant: 'destructive' });
      return;
    }

    const productData = {
      profile_id: profile.id,
      name: name.trim(),
      description: description.trim() || null,
      price: parseFloat(price),
      currency,
      product_type: productType,
      image_url: imageUrl,
      file_url: fileUrl,
      is_active: isActive,
      stock_quantity: productType === 'physical' && stockQuantity ? parseInt(stockQuantity) : null,
      display_order: editingProduct ? editingProduct.display_order : products.length,
    };

    try {
      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id);

        if (error) throw error;
        toast({ title: 'Product updated!' });
        resetForm();
        setShowForm(false);
      } else {
        const { data: newProduct, error } = await supabase
          .from('products')
          .insert(productData)
          .select()
          .single();

        if (error) throw error;
        toast({ title: 'Product created! Now add payment links.' });
        
        // Auto-switch to edit mode so user can add payment links
        setEditingProduct(newProduct as Product);
        setName(newProduct.name);
        setDescription(newProduct.description || '');
        setPrice(newProduct.price.toString());
        setCurrency(newProduct.currency);
        setProductType(newProduct.product_type as 'digital' | 'physical');
        setImageUrl(newProduct.image_url);
        setFileUrl(newProduct.file_url);
        setIsActive(newProduct.is_active);
        setStockQuantity(newProduct.stock_quantity?.toString() || '');
      }

      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      toast({ title: 'Failed to save product', variant: 'destructive' });
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productId);

      if (error) throw error;
      toast({ title: 'Product deleted' });
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({ title: 'Failed to delete product', variant: 'destructive' });
    }
  };

  const toggleActive = async (product: Product) => {
    try {
      const { error } = await supabase
        .from('products')
        .update({ is_active: !product.is_active })
        .eq('id', product.id);

      if (error) throw error;
      fetchProducts();
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="products" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="products" className="gap-2">
            <ShoppingBag className="h-4 w-4" />
            Products
          </TabsTrigger>
          <TabsTrigger value="orders" className="gap-2">
            <ClipboardList className="h-4 w-4" />
            Orders
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          <div className="glass-card p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-semibold text-foreground">VoidShop</h2>
                  <p className="text-sm text-muted-foreground">Sell digital & physical products</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => navigate('/shop-operate')}
                  className="gap-2"
                >
                  <Settings className="h-4 w-4" />
                  Customize Shop
                </Button>
                {profile.username && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => window.open(`/${profile.username}/shop`, '_blank')}
                    className="gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Shop
                  </Button>
                )}
                {!showForm && (
                  <Button onClick={() => setShowForm(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Product
                  </Button>
                )}
              </div>
            </div>

      {/* Product Form */}
      {showForm && (
        <div className="bg-secondary/50 rounded-lg p-6 space-y-4 border border-border/50">
          <h3 className="font-semibold text-foreground">
            {editingProduct ? 'Edit Product' : 'New Product'}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Product Name *</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="My Awesome Product"
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label>Price *</Label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="9.99"
                  className="bg-background"
                  min="0"
                  step="0.01"
                />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="bg-background border border-input rounded-md px-3"
                >
                  <option value="INR">INR ₹</option>
                  <option value="USD">USD $</option>
                  <option value="EUR">EUR €</option>
                  <option value="GBP">GBP £</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your product..."
              className="bg-background resize-none"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Product Type</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={productType === 'digital' ? 'default' : 'outline'}
                onClick={() => setProductType('digital')}
                className="gap-2"
              >
                <FileText className="h-4 w-4" />
                Digital
              </Button>
              <Button
                type="button"
                variant={productType === 'physical' ? 'default' : 'outline'}
                onClick={() => setProductType('physical')}
                className="gap-2"
              >
                <Package className="h-4 w-4" />
                Physical
              </Button>
            </div>
          </div>

          {productType === 'physical' && (
            <div className="space-y-2">
              <Label>Stock Quantity</Label>
              <Input
                type="number"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
                placeholder="Leave empty for unlimited"
                className="bg-background"
                min="0"
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Product Image</Label>
              <div className="flex gap-2">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="bg-background"
                />
              </div>
              {imageUrl && (
                <img src={imageUrl} alt="Preview" className="w-20 h-20 object-cover rounded-lg" />
              )}
            </div>

            {productType === 'digital' && (
              <div className="space-y-2">
                <Label>Digital File</Label>
                <Input
                  type="file"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="bg-background"
                />
                {fileUrl && (
                  <p className="text-sm text-muted-foreground">File uploaded ✓</p>
                )}
              </div>
            )}
          </div>

          {/* Payment Links */}
          {editingProduct ? (
            <div className="pt-4 border-t border-border/50">
              <PaymentLinksManager productId={editingProduct.id} />
            </div>
          ) : (
            <div className="pt-4 border-t border-border/50">
              <p className="text-sm text-muted-foreground text-center py-2">
                💡 Save the product first, then you can add payment links
              </p>
            </div>
          )}

          <div className="flex items-center justify-between py-2">
            <Label>Active</Label>
            <Switch
              checked={isActive}
              onCheckedChange={setIsActive}
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSubmit} disabled={uploading} className="gap-2">
              {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
              {editingProduct ? 'Save Changes' : 'Create Product'}
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => {
                resetForm();
                setShowForm(false);
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Products List */}
      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : products.length === 0 && !showForm ? (
        <div className="text-center py-12 text-muted-foreground">
          <ShoppingBag className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="font-medium">No products yet</p>
          <p className="text-sm">Start selling by adding your first product</p>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className={`flex items-center gap-4 p-4 rounded-lg bg-secondary/50 border border-border/50 ${
                !product.is_active ? 'opacity-60' : ''
              }`}
            >
              <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
              
              {product.image_url ? (
                <img 
                  src={product.image_url} 
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
              ) : (
                <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                  <ImageIcon className="h-6 w-6 text-muted-foreground" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground truncate">{product.name}</p>
                  {product.product_type === 'digital' ? (
                    <FileText className="h-4 w-4 text-primary" />
                  ) : (
                    <Package className="h-4 w-4 text-primary" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {product.currency === 'INR' ? '₹' : product.currency === 'USD' ? '$' : product.currency === 'EUR' ? '€' : '£'}
                  {product.currency === 'INR' ? product.price.toLocaleString('en-IN') : product.price.toFixed(2)}
                  {product.stock_quantity !== null && (
                    <span className="ml-2">• {product.stock_quantity} in stock</span>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleActive(product)}
                >
                  {product.is_active ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEdit(product)}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(product.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
          </div>
        </TabsContent>

        <TabsContent value="orders">
          <OrderManagement profile={profile} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VoidShopTab;
