import socket,struct,fcntl
s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)
def up(n):
    fcntl.ioctl(s,0x8914,struct.pack('16sH14x',n.encode(),0x1|0x40))
up('lo')
def addr(n,a,req):
    fcntl.ioctl(s,req,struct.pack('16sHH4s8x',n.encode(),socket.AF_INET,0,socket.inet_aton(a)))
for i,a in enumerate(['11.1.1.1','11.1.1.2','11.1.1.3'],1):
    addr(f'lo:{i}',a,0x8916); addr(f'lo:{i}','255.255.255.255',0x891c)
