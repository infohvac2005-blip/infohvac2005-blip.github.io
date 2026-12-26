;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZLEV | Civil | Label the elevation (Z) of a picked point
(vl-load-com)
(defun c:HZLEV (/ pt txt)
  (setq pt (getpoint "\nPick point: "))
  (if pt
    (progn
      (setq txt (getpoint "\nText point: "))
      (if txt (command "_.TEXT" txt "" "" (strcat "EL. " (rtos (caddr pt) 2 3))))))
  (princ))
