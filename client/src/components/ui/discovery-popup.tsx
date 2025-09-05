import { Button } from "@/components/ui/button";
import { Mic } from "lucide-react";

interface DiscoveryPopupProps {
  onClose: (tryVoice?: boolean) => void;
}

export function DiscoveryPopup({ onClose }: DiscoveryPopupProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-testid="discovery-popup-overlay">
      <div className="bg-card rounded-lg p-6 max-w-sm w-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Mic className="text-white w-8 h-8" data-testid="discovery-mic-icon" />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-card-foreground" data-testid="discovery-title">
            Voice Input Enhanced!
          </h3>
          <p className="text-muted-foreground text-sm mb-6" data-testid="discovery-description">
            Now optimized for Indian accent – Try voice input in your own language.
          </p>
          <div className="flex gap-3">
            <Button
              onClick={() => onClose(true)}
              className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-medium"
              data-testid="button-try-now"
            >
              Try Now
            </Button>
            <Button
              variant="outline"
              onClick={() => onClose(false)}
              className="flex-1 bg-secondary text-secondary-foreground py-3 rounded-lg font-medium"
              data-testid="button-skip"
            >
              Skip
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
