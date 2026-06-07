import { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import MenuTable from '../../components/admin/MenuTable';
import MenuForm from '../../components/admin/MenuForm';
import Spinner from '../../components/ui/Spinner';
import { useMenus } from '../../hooks/useMenus';

export default function MenusPage() {
  const { menus, loading, error, refetch } = useMenus();
  const [modalOpen, setModalOpen] = useState(false);
  const [editMenu,  setEditMenu]  = useState(null); // null = create, object = edit

  const openCreate = () => { setEditMenu(null); setModalOpen(true); };
  const openEdit   = (menu) => { setEditMenu(menu); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditMenu(null); };

  const handleSuccess = () => {
    closeModal();
    refetch();
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900">Kelola Menu</h1>
          <p className="text-sm text-stone-500 mt-1">{menus.length} menu terdaftar</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={refetch} className="btn-secondary px-3 py-2" aria-label="Refresh" title="Refresh">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
          <button id="add-menu-btn" onClick={openCreate} className="btn-primary">
            <Plus size={16} />
            Tambah Menu
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <Spinner size="lg" className="h-48" />
      ) : error ? (
        <p className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-600">{error}</p>
      ) : (
        <MenuTable menus={menus} onEdit={openEdit} onDelete={refetch} />
      )}

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editMenu ? `Edit: ${editMenu.name}` : 'Tambah Menu Baru'}
        size="md"
      >
        <MenuForm
          menu={editMenu}
          onSuccess={handleSuccess}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
}
