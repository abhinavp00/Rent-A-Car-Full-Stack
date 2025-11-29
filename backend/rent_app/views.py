from rest_framework import viewsets
from .serializer import OwnerSerializers, CarSerializers, CustSerializers
from .models import OwnerProfile, Car_Details, Customer
from .permissions import IsOwnerUser, IsCustUSer
from rest_framework.permissions import AllowAny


class OwnerViewSet(viewsets.ModelViewSet):
    queryset = OwnerProfile.objects.all()
    serializer_class = OwnerSerializers
    permission_classes = [AllowAny]


class CarViewSet(viewsets.ModelViewSet):
    queryset = Car_Details.objects.all()     
    serializer_class = CarSerializers
    permission_classes = [AllowAny]


    def get_queryset(self):
        return Car_Details.objects.all()
 
    def perform_create(self, serializer):
        owner = OwnerProfile.objects.first()
        serializer.save(owner=owner)


class CustViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all()      
    serializer_class = CustSerializers
    permission_classes = [AllowAny]

    def get_queryset(self):
        cust_id = self.request.headers.get("Cust-ID")
        if cust_id:
            return Customer.objects.filter(id=cust_id)
        return Customer.objects.all()

    def perform_create(self, serializer):
        serializer.save()   
