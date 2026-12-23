import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Package, 
  Loader2, 
  Search,
  Eye,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Truck,
  RefreshCw
} from 'lucide-react';
import type { Profile } from '@/types/database';

interface Order {
  id: string;
  product_id: string;
  seller_profile_id: string;
  buyer_email: string;
  buyer_name: string | null;
  amount: number;
  currency: string;
  status: string;
  shipping_address: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    postal_code?: string;
    country?: string;
  } | null;
  notes: string | null;
  payment_intent_id: string | null;
  created_at: string;
  updated_at: string;
  product?: {
    name: string;
    product_type: string;
    image_url: string | null;
  };
}

interface OrderManagementProps {
  profile: Profile;
}

const formatPrice = (price: number, currency: string): string => {
  const currencySymbols: Record<string, string> = {
    INR: '₹',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };
  
  const symbol = currencySymbols[currency] || currency + ' ';
  
  if (currency === 'INR') {
    return symbol + price.toLocaleString('en-IN');
  }
  
  return symbol + price.toFixed(2);
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
    case 'delivered':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    case 'pending':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    case 'processing':
    case 'shipped':
      return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'cancelled':
    case 'refunded':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    default:
      return 'bg-muted text-muted-foreground border-border';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
    case 'delivered':
      return CheckCircle;
    case 'pending':
      return Clock;
    case 'processing':
      return RefreshCw;
    case 'shipped':
      return Truck;
    case 'cancelled':
    case 'refunded':
      return XCircle;
    default:
      return Package;
  }
};

const OrderManagement = ({ profile }: OrderManagementProps) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [updating, setUpdating] = useState(false);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    fetchOrders();
  }, [profile.id]);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          product:products(name, product_type, image_url)
        `)
        .eq('seller_profile_id', profile.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data as Order[]);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast({ title: 'Failed to load orders', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('orders')
        .update({ 
          status: newStatus,
          updated_at: new Date().toISOString()
        })
        .eq('id', orderId);

      if (error) throw error;
      
      toast({ title: `Order status updated to ${newStatus}` });
      fetchOrders();
      
      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (error) {
      console.error('Error updating order:', error);
      toast({ title: 'Failed to update order', variant: 'destructive' });
    } finally {
      setUpdating(false);
    }
  };

  const updateOrderNotes = async (orderId: string) => {
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('orders')
        .update({ 
          notes,
          updated_at: new Date().toISOString()
        })
        .eq('id', orderId);

      if (error) throw error;
      
      toast({ title: 'Notes saved' });
      fetchOrders();
      
      if (selectedOrder) {
        setSelectedOrder({ ...selectedOrder, notes });
      }
    } catch (error) {
      console.error('Error updating notes:', error);
      toast({ title: 'Failed to save notes', variant: 'destructive' });
    } finally {
      setUpdating(false);
    }
  };

  const openOrderDetails = (order: Order) => {
    setSelectedOrder(order);
    setNotes(order.notes || '');
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.buyer_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.buyer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.product?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => ['processing', 'shipped'].includes(o.status)).length,
    completed: orders.filter(o => ['completed', 'delivered'].includes(o.status)).length,
    revenue: orders
      .filter(o => ['completed', 'delivered'].includes(o.status))
      .reduce((sum, o) => sum + o.amount, 0),
  };

  if (loading) {
    return (
      <div className="glass-card p-6 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
          <Package className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-display font-semibold text-foreground">Order Management</h2>
          <p className="text-sm text-muted-foreground">Track and fulfill customer orders</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-secondary/50 rounded-lg p-4">
          <p className="text-2xl font-bold text-foreground">{orderStats.total}</p>
          <p className="text-sm text-muted-foreground">Total Orders</p>
        </div>
        <div className="bg-yellow-500/10 rounded-lg p-4">
          <p className="text-2xl font-bold text-yellow-400">{orderStats.pending}</p>
          <p className="text-sm text-muted-foreground">Pending</p>
        </div>
        <div className="bg-blue-500/10 rounded-lg p-4">
          <p className="text-2xl font-bold text-blue-400">{orderStats.processing}</p>
          <p className="text-sm text-muted-foreground">In Progress</p>
        </div>
        <div className="bg-green-500/10 rounded-lg p-4">
          <p className="text-2xl font-bold text-green-400">
            {formatPrice(orderStats.revenue, 'INR')}
          </p>
          <p className="text-sm text-muted-foreground">Revenue</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px] bg-secondary">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
            <SelectItem value="refunded">Refunded</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="font-medium">
            {orders.length === 0 ? 'No orders yet' : 'No matching orders'}
          </p>
          <p className="text-sm">
            {orders.length === 0 
              ? 'Orders will appear here when customers make purchases' 
              : 'Try adjusting your search or filters'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => {
            const StatusIcon = getStatusIcon(order.status);
            return (
              <div
                key={order.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 border border-border/50 hover:bg-secondary/70 transition-colors cursor-pointer"
                onClick={() => openOrderDetails(order)}
              >
                {/* Product Image */}
                {order.product?.image_url ? (
                  <img 
                    src={order.product.image_url} 
                    alt={order.product.name}
                    className="w-14 h-14 object-cover rounded-lg shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center shrink-0">
                    {order.product?.product_type === 'digital' ? (
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <Package className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                )}

                {/* Order Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-foreground truncate">
                      {order.product?.name || 'Product'}
                    </p>
                    <Badge className={`shrink-0 ${getStatusColor(order.status)}`}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {order.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {order.buyer_name || order.buyer_email}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>

                {/* Amount */}
                <div className="text-right shrink-0">
                  <p className="font-semibold text-primary">
                    {formatPrice(order.amount, order.currency)}
                  </p>
                  <Button variant="ghost" size="sm" className="gap-1 mt-1">
                    <Eye className="h-4 w-4" />
                    View
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Order Details Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Order Details
            </DialogTitle>
            <DialogDescription>
              Order #{selectedOrder?.id.slice(0, 8)}
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Product Info */}
              <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                {selectedOrder.product?.image_url ? (
                  <img 
                    src={selectedOrder.product.image_url} 
                    alt={selectedOrder.product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                    <Package className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-foreground text-lg">
                    {selectedOrder.product?.name}
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    {formatPrice(selectedOrder.amount, selectedOrder.currency)}
                  </p>
                  <Badge variant="outline" className="mt-1">
                    {selectedOrder.product?.product_type === 'digital' ? 'Digital' : 'Physical'}
                  </Badge>
                </div>
              </div>

              {/* Status Update */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Order Status</label>
                <div className="flex gap-2">
                  <Select 
                    value={selectedOrder.status} 
                    onValueChange={(value) => updateOrderStatus(selectedOrder.id, value)}
                    disabled={updating}
                  >
                    <SelectTrigger className="flex-1 bg-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="refunded">Refunded</SelectItem>
                    </SelectContent>
                  </Select>
                  {updating && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
                </div>
              </div>

              {/* Customer Info */}
              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">Customer Information</p>
                <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">{selectedOrder.buyer_email}</span>
                  </div>
                  {selectedOrder.buyer_name && (
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Name:</span>
                      <span className="text-foreground">{selectedOrder.buyer_name}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">
                      {new Date(selectedOrder.created_at).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Shipping Address (for physical products) */}
              {selectedOrder.shipping_address && (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-foreground">Shipping Address</p>
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-foreground">
                        {selectedOrder.shipping_address.line1 && (
                          <p>{selectedOrder.shipping_address.line1}</p>
                        )}
                        {selectedOrder.shipping_address.line2 && (
                          <p>{selectedOrder.shipping_address.line2}</p>
                        )}
                        <p>
                          {[
                            selectedOrder.shipping_address.city,
                            selectedOrder.shipping_address.state,
                            selectedOrder.shipping_address.postal_code
                          ].filter(Boolean).join(', ')}
                        </p>
                        {selectedOrder.shipping_address.country && (
                          <p>{selectedOrder.shipping_address.country}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notes */}
              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">Order Notes</p>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add notes about this order..."
                  className="bg-secondary resize-none"
                  rows={3}
                />
                <Button 
                  onClick={() => updateOrderNotes(selectedOrder.id)}
                  disabled={updating || notes === (selectedOrder.notes || '')}
                  size="sm"
                >
                  {updating && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                  Save Notes
                </Button>
              </div>

              {/* Payment Info */}
              {selectedOrder.payment_intent_id && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Payment Reference</p>
                  <p className="text-sm text-muted-foreground font-mono bg-secondary/50 p-2 rounded-sm">
                    {selectedOrder.payment_intent_id}
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OrderManagement;
