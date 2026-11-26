import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useProgress } from "@react-three/drei";

// Full-page loading overlay. Rendered in the normal DOM (not inside a
// <Canvas>), so it must not use drei's <Html>. useProgress is a global store
// fed by THREE.DefaultLoadingManager, so it can be read from anywhere.
const PageLoader = () => {
  const { progress, active } = useProgress();
  const [visible, setVisible] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (active) setStarted(true);
  }, [active]);

  useEffect(() => {
    // Loading finished.
    if (started && !active && progress === 100) {
      const t = setTimeout(() => setVisible(false), 200);
      return () => clearTimeout(t);
    }
    // Nothing started loading shortly after mount: don't get stuck.
    if (!started && !active) {
      const t = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(t);
    }
  }, [started, active, progress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-primary"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-white/20 border-t-white" />
          <p className="text-[14px] font-extrabold text-white">
            {progress.toFixed(0)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
