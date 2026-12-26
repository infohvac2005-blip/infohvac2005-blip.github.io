;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZCONC | Civil | Concrete volume from L x W x T x qty
(vl-load-com)
(defun c:HZCONC (/ L W T q waste v pt)
  (setq L (getreal "\nLength m: ") W (getreal "\nWidth m: ")
        T (getreal "\nThickness m: ") q (getint "\nQuantity: ")
        waste (getreal "\nWaste %: "))
  (if (and L W T q waste)
    (progn
      (setq v (* L W T q (+ 1.0 (/ waste 100.0))))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" "" (strcat "CONCRETE " (rtos v 2 2) " m3")))
      (princ (strcat "\nVolume = " (rtos v 2 3) " m3"))))
  (princ))
