; ============================================================
; File    : 14-area-volume.lsp
; Command : AREAVOL
; Usage   : Type AREAVOL, pick closed polyline/region or
;           enter length x width. Enter height for volume
;           and air-change / cooling rough check optional.
; ============================================================
(vl-load-com)
(defun c:AREAVOL (/ ent obj area len wid h vol)
  (setq ent (car (entsel "\nPick closed boundary (Enter to type LxW): ")))
  (if ent
    (progn
      (setq obj (vlax-ename->vla-object ent))
      (if (vlax-property-available-p obj 'Area)
        (setq area (vla-get-Area obj))
      )
    )
    (progn
      (setq len (getreal "\nLength: "))
      (setq wid (getreal "\nWidth: "))
      (if (and len wid) (setq area (* len wid)))
    )
  )
  (if area
    (progn
      (princ (strcat "\nArea = " (rtos area 2 3)))
      (setq h (getreal "\nHeight for volume <3>: "))
      (if (null h) (setq h 3.0))
      (setq vol (* area h))
      (princ (strcat "\nVolume = " (rtos vol 2 3)))
      (princ (strcat "\nAt 6 ACH airflow approx = "
                     (rtos (/ (* vol 6.0) 3.6) 2 1) " L/s (if units m)"))
    )
    (princ "\nNo area obtained.")
  )
  (princ)
)
(princ "\nAREAVOL loaded.")
(princ)
