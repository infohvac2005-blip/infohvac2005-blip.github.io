;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZXYZ | Civil | Export selected point coordinates to CSV
(vl-load-com)
(defun c:HZXYZ (/ ss i e p f path)
  (setq path (getfiled "Save coordinates CSV" "" "csv" 1))
  (if (and path (setq ss (ssget '((0 . "POINT")))))
    (progn
      (setq f (open path "w"))
      (write-line "No,X,Y,Z" f)
      (setq i 0)
      (while (< i (sslength ss))
        (setq e (entget (ssname ss i)) p (cdr (assoc 10 e)))
        (write-line (strcat (itoa (1+ i)) "," (rtos (car p) 2 3) "," (rtos (cadr p) 2 3) "," (rtos (caddr p) 2 3)) f)
        (setq i (1+ i)))
      (close f)
      (princ (strcat "\nExported " (itoa i) " points to " path))))
  (princ))
