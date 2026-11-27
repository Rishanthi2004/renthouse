import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, MapPin, Trash2, X } from 'lucide-react';
import { Property } from '../types/property';
import { ResilientImage } from './ResilientImage';

interface WishlistDrawerProps {
  open: boolean;
  savedProperties: Property[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onViewDetails: (id: string) => void;
}

export function WishlistDrawer({
  open,
  savedProperties,
  onClose,
  onRemove,
  onViewDetails,
}: WishlistDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#282522]/55 flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FAF9F5] h-full shadow-2xl flex flex-col border-l border-[#282522]/10"
            aria-label="Saved Homes Wishlist"
          >
            <div className="px-6 py-5 border-b border-[#282522]/10 flex items-center justify-between bg-white">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#282522]">
                  Saved Rental Homes
                </h2>
                <p className="text-xs text-[#6A635B] mt-0.5 tabular-nums">
                  {savedProperties.length}{' '}
                  {savedProperties.length === 1 ? 'property' : 'properties'} shortlisted
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full hover:bg-[#F1EEE6] flex items-center justify-center text-[#282522] cursor-pointer"
                aria-label="Close Wishlist"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
              {savedProperties.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#F1EEE6] text-[#493A32] flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-5 h-5" />
                  </div>
                  <p className="font-display text-base font-semibold text-[#282522]">
                    Your wishlist is empty
                  </p>
                  <p className="text-xs text-[#6A635B] mt-1.5 max-w-xs mx-auto leading-relaxed">
                    Tap the heart icon on any rental home to compare and revisit
                    your favorite properties anytime.
                  </p>
                </div>
              ) : (
                savedProperties.map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-white rounded-2xl p-3 border border-[#282522]/8 flex gap-3.5 items-center"
                  >
                    <div
                      onClick={() => {
                        onClose();
                        onViewDetails(prop.id);
                      }}
                      className="w-24 h-20 rounded-xl overflow-hidden bg-[#F1EEE6] shrink-0 cursor-pointer"
                    >
                      <ResilientImage
                        src={prop.images[0]}
                        alt={prop.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        onClick={() => {
                          onClose();
                          onViewDetails(prop.id);
                        }}
                        className="font-display text-sm font-semibold text-[#282522] truncate cursor-pointer hover:text-[#493A32]"
                      >
                        {prop.name}
                      </h3>
                      <p className="text-xs text-[#6A635B] flex items-center gap-1 mt-0.5 truncate">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">
                          {prop.locality}, {prop.city}
                        </span>
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#493A32] truncate">
                          {prop.bhk > 0 ? `${prop.bhk} BHK · ` : ''}
                          {prop.furnishing}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onViewDetails(prop.id);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#282522] hover:text-[#493A32] cursor-pointer"
                          >
                            <span>Details</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemove(prop.id)}
                            className="p-1.5 rounded-lg text-[#6A635B] hover:text-[#282522] hover:bg-[#F1EEE6] cursor-pointer"
                            aria-label={`Remove ${prop.name} from wishlist`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
