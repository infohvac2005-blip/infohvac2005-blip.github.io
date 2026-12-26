;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZLEN | Civil | Total length of selected lines/polylines/arcs
(vl-load-com)
(defun c:HZLEN (/ ss i e len total)
  (setq total 0.0)
  (if (setq ss (ssget '((0 . "LINE,LWPOLYLINE,POLYLINE,ARC,CIRCLE"))))
    (progn
      (setq i 0)
      (while (< i (sslength ss))
        (setq e (ssname ss i))
        (setq len (vlax-curve-getDistAtParam e (vlax-curve-getEndParam e)))
        (if len (setq total (+ total len)))
        (setq i (1+ i)))
      (princ (strcat "\nHorizon HZLEN total length = " (rtos total 2 3) " drawing units")))
    (princ "\nNothing selected."))
  (princ))
