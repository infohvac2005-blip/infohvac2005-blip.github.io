; ============================================================
; File    : 13-total-length.lsp
; Command : TOTLEN
; Usage   : Type TOTLEN, select LINE / LWPOLYLINE / ARC /
;           CIRCLE objects. Prints total length using
;           vlax-curve functions (loads vl-load-com).
; ============================================================
(vl-load-com)
(defun c:TOTLEN (/ ss i ent obj len total)
  (setq ss (ssget '((0 . "LINE,LWPOLYLINE,POLYLINE,ARC,CIRCLE"))))
  (setq total 0.0)
  (if ss
    (progn
      (setq i 0)
      (while (< i (sslength ss))
        (setq ent (ssname ss i))
        (setq obj (vlax-ename->vla-object ent))
        (setq len (vlax-curve-getDistAtParam obj
                    (vlax-curve-getEndParam obj)))
        (if len (setq total (+ total len)))
        (setq i (1+ i))
      )
      (princ (strcat "\nObjects: " (itoa (sslength ss))
                     "\nTotal length = " (rtos total 2 3)))
    )
    (princ "\nNothing selected.")
  )
  (princ)
)
(princ "\nTOTLEN loaded.")
(princ)
