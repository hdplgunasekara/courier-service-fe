import { ReactNode, useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { statusChangeOptions } from "@/pages/ShipmentsPage";
import {
  fetchShipmentById,
  updateShipmentStatus,
} from "@/store/slices/shipmentSlice";
import { useAppDispatch } from "@/hooks/redux";
import { ShipmentStatus } from "@/types";
import toast from "react-hot-toast";

interface Props {
  children?: ReactNode;
  status?: ShipmentStatus;
  shipmentId?: string;
}

const UpdateShipmentModal = ({
  children,
  status: prevStatus,
  shipmentId: id,
}: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const dispatch = useAppDispatch();
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(prevStatus);

  const handleSave = async () => {
    if (!id || !status) return;

    const trimmedLocation = location.trim();
    const trimmedDescription = description.trim();

    if (
      trimmedLocation.length > 0 &&
      (trimmedLocation.length < 2 || trimmedLocation.length > 300)
    ) {
      toast.error("Location must be between 2 and 300 characters");
      return;
    }

    if (
      trimmedDescription.length > 0 &&
      (trimmedDescription.length < 5 || trimmedDescription.length > 100)
    ) {
      toast.error("Description must be between 5 and 100 characters");
      return;
    }

    try {
      const payload: {
        id: string;
        status: ShipmentStatus;
        location?: string;
        description?: string;
      } = { id, status };
      if (trimmedLocation.length > 0) {
        payload.location = trimmedLocation;
      }
      if (trimmedDescription.length > 0) {
        payload.description = trimmedDescription;
      }

      await dispatch(updateShipmentStatus(payload));
      const res = await dispatch(fetchShipmentById(id));

      if (res) {
        toast.success("Shipment status updated successfully!");
      }

      setModalOpen(false);
    } catch (error) {
      toast.error("Failed to update shipment status");
    }
  };

  return (
    <Dialog open={modalOpen} onOpenChange={setModalOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="status">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ShipmentStatus)}
              className="input min-w-[150px]"
            >
              {statusChangeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              value={location}
              min={2}
              required
              max={200}
              minLength={2}
              maxLength={200}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location"
              className="input"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="description">Description</label>
            <textarea
              rows={3}
              cols={5}
              id="description"
              value={description}
              minLength={5}
              maxLength={100}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter location"
              className="input min-h-20"
            />
          </div>
        </div>

        <DialogFooter className="space-x-2">
          <DialogClose>Cancel</DialogClose>
          <button
            type="submit"
            className="btn-primary"
            onClick={handleSave}
            disabled={!status}
          >
            Save
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateShipmentModal;
