;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZSLOPE | Plumbing | Drainage pipe drop from length and slope %
(vl-load-com)
(defun c:HZSLOPE (/ len slope drop pt)
  (setq len (getreal "\nPipe length m: ") slope (getreal "\nSlope %: "))
  (if (and len slope)
    (progn
      (setq drop (* slope len 10.0))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" ""
        (strcat "SLOPE " (rtos slope 2 2) "% DROP " (rtos drop 2 0) " mm")))
      (princ (strcat "\nDrop = " (rtos drop 2 1) " mm"))))
  (princ))
